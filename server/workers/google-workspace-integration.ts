/**
 * Google Workspace Integration
 * Links all cleaned lead documents to Google Drive, Sheets, and Docs
 * FAANG Enterprise-Grade | 110% Protocol
 */

import { google } from 'googleapis';
import { CleanedPropertyData } from './scraping-suites/index';

const GOOGLE_WORKSPACE_EMAIL = 'info@infinityxone@gmail.com';
const SCOPES = [
  'https://www.googleapis.com/auth/drive',
  'https://www.googleapis.com/auth/spreadsheets',
  'https://www.googleapis.com/auth/documents',
  'https://www.googleapis.com/auth/gmail.send'
];

export class GoogleWorkspaceIntegration {
  private auth: any;
  private drive: any;
  private sheets: any;
  private docs: any;
  private gmail: any;

  constructor() {
    this.initializeAuth();
  }

  /**
   * Initialize Google Auth
   */
  private async initializeAuth() {
    const credentials = JSON.parse(process.env.GCP_SA_KEY || '{}');
    
    this.auth = new google.auth.GoogleAuth({
      credentials,
      scopes: SCOPES
    });

    const authClient = await this.auth.getClient();
    
    this.drive = google.drive({ version: 'v3', auth: authClient });
    this.sheets = google.sheets({ version: 'v4', auth: authClient });
    this.docs = google.docs({ version: 'v1', auth: authClient });
    this.gmail = google.gmail({ version: 'v1', auth: authClient });
  }

  /**
   * Main Export Function: Export all cleaned leads to Google Workspace
   */
  async exportToWorkspace(leads: CleanedPropertyData[]): Promise<{
    driveFolder: string;
    spreadsheet: string;
    documents: string[];
    emailSent: boolean;
  }> {
    console.log(`📤 Exporting ${leads.length} leads to Google Workspace...`);

    // Step 1: Create Drive folder for this batch
    const folderId = await this.createDriveFolder();

    // Step 2: Create master Google Sheet
    const spreadsheetId = await this.createMasterSpreadsheet(leads, folderId);

    // Step 3: Create individual Google Docs for each lead
    const documentIds = await this.createLeadDocuments(leads, folderId);

    // Step 4: Send summary email via Gmail
    const emailSent = await this.sendSummaryEmail(leads.length, spreadsheetId, folderId);

    console.log(`✅ Export complete!`);
    console.log(`📁 Drive Folder: https://drive.google.com/drive/folders/${folderId}`);
    console.log(`📊 Spreadsheet: https://docs.google.com/spreadsheets/d/${spreadsheetId}`);
    console.log(`📄 Documents: ${documentIds.length} docs created`);

    return {
      driveFolder: `https://drive.google.com/drive/folders/${folderId}`,
      spreadsheet: `https://docs.google.com/spreadsheets/d/${spreadsheetId}`,
      documents: documentIds.map(id => `https://docs.google.com/document/d/${id}`),
      emailSent
    };
  }

  /**
   * Step 1: Create Drive Folder
   */
  private async createDriveFolder(): Promise<string> {
    const timestamp = new Date().toISOString().split('T')[0];
    const folderName = `Lead Sniper - ${timestamp}`;

    const response = await this.drive.files.create({
      requestBody: {
        name: folderName,
        mimeType: 'application/vnd.google-apps.folder'
      },
      fields: 'id'
    });

    return response.data.id;
  }

  /**
   * Step 2: Create Master Google Sheet
   */
  private async createMasterSpreadsheet(leads: CleanedPropertyData[], folderId: string): Promise<string> {
    const timestamp = new Date().toISOString().split('T')[0];
    const sheetName = `Lead Sniper Master - ${timestamp}`;

    // Create spreadsheet
    const response = await this.sheets.spreadsheets.create({
      requestBody: {
        properties: {
          title: sheetName
        },
        sheets: [
          {
            properties: {
              title: 'Leads',
              gridProperties: {
                frozenRowCount: 1
              }
            }
          }
        ]
      }
    });

    const spreadsheetId = response.data.spreadsheetId;

    // Move to folder
    await this.drive.files.update({
      fileId: spreadsheetId,
      addParents: folderId,
      fields: 'id, parents'
    });

    // Populate with data
    await this.populateSpreadsheet(spreadsheetId, leads);

    return spreadsheetId;
  }

  /**
   * Populate Spreadsheet with Lead Data
   */
  private async populateSpreadsheet(spreadsheetId: string, leads: CleanedPropertyData[]) {
    // Header row
    const headers = [
      'Address',
      'City',
      'State',
      'ZIP',
      'County',
      'Owner Name',
      'Owner Phone',
      'Owner Email',
      'Property Type',
      'Bedrooms',
      'Bathrooms',
      'Sqft',
      'Estimated Value',
      'Last Sale Price',
      'Last Sale Date',
      'Equity',
      'Distress Score',
      'Distress Reasons',
      'Motivation',
      'Tax Delinquent',
      'Foreclosure',
      'Vacant',
      'Source',
      'Scraped At',
      'Confidence'
    ];

    // Data rows
    const rows = leads.map(lead => [
      lead.address.street,
      lead.address.city,
      lead.address.state,
      lead.address.zip,
      lead.address.county,
      lead.owner.name,
      lead.owner.phone || '',
      lead.owner.email || '',
      lead.property.type,
      lead.property.bedrooms || '',
      lead.property.bathrooms || '',
      lead.property.sqft || '',
      lead.financial.estimatedValue,
      lead.financial.lastSalePrice || '',
      lead.financial.lastSaleDate || '',
      lead.financial.equity,
      lead.distress.score,
      lead.distress.reasons.join(', '),
      lead.motivation,
      lead.distress.indicators.taxDelinquent ? 'Yes' : 'No',
      lead.distress.indicators.foreclosure ? 'Yes' : 'No',
      lead.distress.indicators.vacant ? 'Yes' : 'No',
      lead.metadata.source,
      lead.metadata.scrapedAt,
      Math.round(lead.metadata.confidence * 100) + '%'
    ]);

    const values = [headers, ...rows];

    await this.sheets.spreadsheets.values.update({
      spreadsheetId,
      range: 'Leads!A1',
      valueInputOption: 'RAW',
      requestBody: {
        values
      }
    });

    // Format header row
    await this.sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: {
        requests: [
          {
            repeatCell: {
              range: {
                sheetId: 0,
                startRowIndex: 0,
                endRowIndex: 1
              },
              cell: {
                userEnteredFormat: {
                  backgroundColor: { red: 0, green: 0.4, blue: 1 },
                  textFormat: {
                    foregroundColor: { red: 1, green: 1, blue: 1 },
                    bold: true
                  }
                }
              },
              fields: 'userEnteredFormat(backgroundColor,textFormat)'
            }
          },
          {
            autoResizeDimensions: {
              dimensions: {
                sheetId: 0,
                dimension: 'COLUMNS',
                startIndex: 0,
                endIndex: headers.length
              }
            }
          }
        ]
      }
    });
  }

  /**
   * Step 3: Create Individual Google Docs for High-Value Leads
   */
  private async createLeadDocuments(leads: CleanedPropertyData[], folderId: string): Promise<string[]> {
    const documentIds: string[] = [];

    // Only create docs for high-value leads (distress score >= 50)
    const highValueLeads = leads.filter(lead => lead.distress.score >= 50);

    console.log(`📄 Creating ${highValueLeads.length} Google Docs for high-value leads...`);

    for (const lead of highValueLeads) {
      try {
        const docId = await this.createLeadDocument(lead, folderId);
        documentIds.push(docId);
      } catch (error) {
        console.error(`Error creating doc for ${lead.address.fullAddress}:`, error);
      }
    }

    return documentIds;
  }

  /**
   * Create Individual Lead Document
   */
  private async createLeadDocument(lead: CleanedPropertyData, folderId: string): Promise<string> {
    const docTitle = `${lead.address.street} - ${lead.owner.name}`;

    // Create document
    const response = await this.docs.documents.create({
      requestBody: {
        title: docTitle
      }
    });

    const documentId = response.data.documentId;

    // Move to folder
    await this.drive.files.update({
      fileId: documentId,
      addParents: folderId,
      fields: 'id, parents'
    });

    // Populate document content
    await this.populateLeadDocument(documentId, lead);

    return documentId;
  }

  /**
   * Populate Lead Document with Formatted Content
   */
  private async populateLeadDocument(documentId: string, lead: CleanedPropertyData) {
    const content = this.generateLeadDocumentContent(lead);

    await this.docs.documents.batchUpdate({
      documentId,
      requestBody: {
        requests: [
          {
            insertText: {
              location: { index: 1 },
              text: content
            }
          }
        ]
      }
    });
  }

  /**
   * Generate Lead Document Content (Human-Readable)
   */
  private generateLeadDocumentContent(lead: CleanedPropertyData): string {
    return `LEAD SNIPER - PROPERTY INTELLIGENCE REPORT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PROPERTY ADDRESS
${lead.address.fullAddress}

DISTRESS SCORE: ${lead.distress.score}/100 (${lead.motivation} Motivation)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

OWNER INFORMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Name:           ${lead.owner.name}
Phone:          ${lead.owner.phone || 'Not available'}
Email:          ${lead.owner.email || 'Not available'}
Mailing Address: ${lead.owner.mailingAddress || 'Same as property'}

PROPERTY DETAILS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Type:           ${lead.property.type}
Bedrooms:       ${lead.property.bedrooms || 'N/A'}
Bathrooms:      ${lead.property.bathrooms || 'N/A'}
Square Feet:    ${lead.property.sqft ? lead.property.sqft.toLocaleString() : 'N/A'}
Lot Size:       ${lead.property.lotSize ? lead.property.lotSize + ' acres' : 'N/A'}
Year Built:     ${lead.property.yearBuilt || 'N/A'}

FINANCIAL ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Estimated Value:    $${lead.financial.estimatedValue.toLocaleString()}
Last Sale Price:    $${lead.financial.lastSalePrice?.toLocaleString() || 'N/A'}
Last Sale Date:     ${lead.financial.lastSaleDate || 'N/A'}
Equity:             $${lead.financial.equity.toLocaleString()}
Tax Assessed Value: $${lead.financial.taxAssessedValue?.toLocaleString() || 'N/A'}
Annual Taxes:       $${lead.financial.annualTaxes?.toLocaleString() || 'N/A'}

DISTRESS INDICATORS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${lead.distress.reasons.map(reason => `✓ ${reason}`).join('\n')}

Tax Delinquent:     ${lead.distress.indicators.taxDelinquent ? 'YES' : 'No'}
Foreclosure:        ${lead.distress.indicators.foreclosure ? 'YES' : 'No'}
Pre-Foreclosure:    ${lead.distress.indicators.preForeclosure ? 'YES' : 'No'}
Probate:            ${lead.distress.indicators.probate ? 'YES' : 'No'}
Vacant:             ${lead.distress.indicators.vacant ? 'YES' : 'No'}
Code Violations:    ${lead.distress.indicators.codeViolations ? 'YES' : 'No'}
Bankruptcy:         ${lead.distress.indicators.bankruptcy ? 'YES' : 'No'}

RECOMMENDED ACTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${this.generateRecommendedActions(lead)}

METADATA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Source:         ${lead.metadata.source}
Scraped At:     ${new Date(lead.metadata.scrapedAt).toLocaleString()}
Confidence:     ${Math.round(lead.metadata.confidence * 100)}%

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Generated by Lead Sniper AI | Infinity X One Systems
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`;
  }

  /**
   * Generate Recommended Actions based on distress indicators
   */
  private generateRecommendedActions(lead: CleanedPropertyData): string {
    const actions: string[] = [];

    if (lead.distress.indicators.taxDelinquent) {
      actions.push('1. Contact owner about tax relief options');
      actions.push('2. Offer to purchase property to clear tax debt');
    }

    if (lead.distress.indicators.foreclosure || lead.distress.indicators.preForeclosure) {
      actions.push('3. Reach out immediately - time-sensitive opportunity');
      actions.push('4. Offer cash purchase to avoid foreclosure');
    }

    if (lead.distress.indicators.probate) {
      actions.push('5. Contact estate executor or attorney');
      actions.push('6. Offer fair market value for quick sale');
    }

    if (lead.distress.indicators.vacant) {
      actions.push('7. Drive by property to assess condition');
      actions.push('8. Send direct mail campaign');
    }

    if (lead.financial.equity > 100000) {
      actions.push('9. High equity property - strong negotiation position');
    }

    if (actions.length === 0) {
      actions.push('1. Initial contact via phone/email');
      actions.push('2. Build rapport and understand situation');
      actions.push('3. Present solution that benefits both parties');
    }

    return actions.join('\n');
  }

  /**
   * Step 4: Send Summary Email via Gmail
   */
  private async sendSummaryEmail(leadCount: number, spreadsheetId: string, folderId: string): Promise<boolean> {
    const subject = `Lead Sniper Report - ${leadCount} New Leads`;
    const body = `
Lead Sniper has completed a scraping run and found ${leadCount} new distressed property leads.

📊 Master Spreadsheet:
https://docs.google.com/spreadsheets/d/${spreadsheetId}

📁 All Documents:
https://drive.google.com/drive/folders/${folderId}

Summary:
- Total Leads: ${leadCount}
- High Priority (Score >= 70): TBD
- Medium Priority (Score 50-69): TBD
- Lower Priority (Score < 50): TBD

Next Steps:
1. Review high-priority leads first
2. Begin outreach campaign
3. Track responses in CRM

---
Generated by Lead Sniper AI
Infinity X One Systems
`;

    const message = [
      `To: ${GOOGLE_WORKSPACE_EMAIL}`,
      `Subject: ${subject}`,
      '',
      body
    ].join('\n');

    const encodedMessage = Buffer.from(message).toString('base64').replace(/\+/g, '-').replace(/\//g, '_');

    try {
      await this.gmail.users.messages.send({
        userId: 'me',
        requestBody: {
          raw: encodedMessage
        }
      });

      return true;
    } catch (error) {
      console.error('Error sending email:', error);
      return false;
    }
  }
}
