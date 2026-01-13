/**
 * Distressed Asset Autonomous Engine - Layer 1: Ingestion
 * Google Apps Script to parse lead emails and send to BigQuery
 * 
 * Setup Instructions:
 * 1. Open Google Apps Script: script.google.com
 * 2. Create new project: "Lead Email Parser"
 * 3. Paste this code
 * 4. Set up trigger: onNewEmail (time-driven, every 1 minute)
 * 5. Authorize Gmail and BigQuery access
 */

// Configuration
const CONFIG = {
  PROJECT_ID: 'infinity-x-one-systems',
  DATASET_ID: 'distressed_leads',
  TABLE_ID: 'raw_leads',
  LABEL_NAME: 'LeadProcessed',
  SEARCH_QUERY: 'subject:(lead OR property OR distressed OR motivated seller) is:unread',
  BUCKET_NAME: 'infinity-x-leads-photos'
};

/**
 * Main function - runs every minute via trigger
 */
function onNewEmail() {
  try {
    // Search for unread lead emails
    const threads = GmailApp.search(CONFIG.SEARCH_QUERY, 0, 50);
    
    if (threads.length === 0) {
      Logger.log('No new lead emails found');
      return;
    }
    
    Logger.log(`Found ${threads.length} new lead emails`);
    
    // Get or create label
    const label = getOrCreateLabel(CONFIG.LABEL_NAME);
    
    // Process each thread
    threads.forEach(thread => {
      const messages = thread.getMessages();
      
      messages.forEach(message => {
        if (message.isUnread()) {
          try {
            // Parse lead data from email
            const leadData = parseLeadEmail(message);
            
            if (leadData) {
              // Send to BigQuery
              insertIntoBigQuery(leadData);
              
              // Handle attachments (property photos)
              processAttachments(message, leadData.leadId);
              
              // Mark as read and label
              message.markRead();
              thread.addLabel(label);
              
              Logger.log(`✅ Processed lead: ${leadData.address}`);
            }
          } catch (error) {
            Logger.log(`❌ Error processing message: ${error.message}`);
            // Send error notification
            sendErrorNotification(message, error);
          }
        }
      });
    });
    
    Logger.log(`✅ Processed ${threads.length} email threads`);
    
  } catch (error) {
    Logger.log(`❌ Fatal error in onNewEmail: ${error.message}`);
    sendErrorNotification(null, error);
  }
}

/**
 * Parse lead data from email body
 */
function parseLeadEmail(message) {
  const subject = message.getSubject();
  const body = message.getPlainBody();
  const from = message.getFrom();
  const date = message.getDate();
  
  // Extract lead information using regex patterns
  const leadData = {
    leadId: Utilities.getUuid(),
    receivedAt: date.toISOString(),
    source: extractSource(from, subject),
    rawEmail: body,
    
    // Property details
    address: extractAddress(body),
    city: extractCity(body),
    state: extractState(body),
    zip: extractZip(body),
    
    // Financial details
    askingPrice: extractPrice(body, ['asking', 'price', 'listed']),
    estimatedValue: extractPrice(body, ['value', 'worth', 'arv']),
    mortgage: extractPrice(body, ['mortgage', 'owed', 'loan']),
    
    // Property details
    bedrooms: extractNumber(body, ['bed', 'br', 'bedroom']),
    bathrooms: extractNumber(body, ['bath', 'ba', 'bathroom']),
    sqft: extractNumber(body, ['sqft', 'sq ft', 'square feet']),
    yearBuilt: extractYear(body),
    propertyType: extractPropertyType(body),
    condition: extractCondition(body),
    
    // Seller details
    sellerName: extractSellerName(body),
    sellerPhone: extractPhone(body),
    sellerEmail: extractEmail(body),
    motivation: extractMotivation(body),
    timeline: extractTimeline(body),
    
    // Metadata
    status: 'new',
    processedAt: new Date().toISOString(),
    confidenceScore: 0
  };
  
  // Validate required fields
  if (!leadData.address || !leadData.city || !leadData.state) {
    Logger.log(`⚠️ Incomplete lead data - missing address information`);
    return null;
  }
  
  return leadData;
}

/**
 * Insert lead data into BigQuery
 */
function insertIntoBigQuery(leadData) {
  try {
    const request = {
      rows: [{
        json: leadData
      }]
    };
    
    BigQuery.Tabledata.insertAll(
      request,
      CONFIG.PROJECT_ID,
      CONFIG.DATASET_ID,
      CONFIG.TABLE_ID
    );
    
    Logger.log(`✅ Inserted lead into BigQuery: ${leadData.leadId}`);
    
  } catch (error) {
    Logger.log(`❌ BigQuery insert error: ${error.message}`);
    throw error;
  }
}

/**
 * Process email attachments (property photos)
 */
function processAttachments(message, leadId) {
  const attachments = message.getAttachments();
  
  if (attachments.length === 0) {
    return;
  }
  
  Logger.log(`Found ${attachments.length} attachments for lead ${leadId}`);
  
  attachments.forEach((attachment, index) => {
    const contentType = attachment.getContentType();
    
    // Only process images
    if (contentType.startsWith('image/')) {
      try {
        // Upload to Cloud Storage
        const fileName = `${leadId}/photo_${index}_${attachment.getName()}`;
        uploadToCloudStorage(attachment, fileName);
        
        Logger.log(`✅ Uploaded photo: ${fileName}`);
      } catch (error) {
        Logger.log(`❌ Error uploading photo: ${error.message}`);
      }
    }
  });
}

/**
 * Upload file to Cloud Storage
 */
function uploadToCloudStorage(attachment, fileName) {
  // Note: Apps Script doesn't have direct Cloud Storage API
  // Use Cloud Storage JSON API via UrlFetchApp
  
  const blob = attachment.copyBlob();
  const bytes = blob.getBytes();
  
  // Get OAuth token
  const token = ScriptApp.getOAuthToken();
  
  // Upload to Cloud Storage
  const url = `https://storage.googleapis.com/upload/storage/v1/b/${CONFIG.BUCKET_NAME}/o?uploadType=media&name=${encodeURIComponent(fileName)}`;
  
  const options = {
    method: 'post',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': attachment.getContentType()
    },
    payload: bytes,
    muteHttpExceptions: true
  };
  
  const response = UrlFetchApp.fetch(url, options);
  
  if (response.getResponseCode() !== 200) {
    throw new Error(`Upload failed: ${response.getContentText()}`);
  }
}

// ============================================================================
// EXTRACTION FUNCTIONS
// ============================================================================

function extractSource(from, subject) {
  if (from.includes('zillow')) return 'Zillow';
  if (from.includes('realtor')) return 'Realtor.com';
  if (from.includes('redfin')) return 'Redfin';
  if (subject.toLowerCase().includes('foreclosure')) return 'Foreclosure List';
  if (subject.toLowerCase().includes('probate')) return 'Probate List';
  return 'Email';
}

function extractAddress(text) {
  // Match street address patterns
  const patterns = [
    /\d+\s+[A-Za-z0-9\s]+(?:Street|St|Avenue|Ave|Road|Rd|Drive|Dr|Lane|Ln|Boulevard|Blvd|Court|Ct|Circle|Cir|Way)/i,
    /Address:\s*([^\n]+)/i,
    /Property:\s*([^\n]+)/i
  ];
  
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      return match[0].trim();
    }
  }
  
  return null;
}

function extractCity(text) {
  const match = text.match(/(?:City|Town):\s*([A-Za-z\s]+)/i);
  if (match) return match[1].trim();
  
  // Try to extract from full address
  const addressMatch = text.match(/,\s*([A-Za-z\s]+),\s*[A-Z]{2}/);
  if (addressMatch) return addressMatch[1].trim();
  
  return null;
}

function extractState(text) {
  const match = text.match(/\b([A-Z]{2})\b\s*\d{5}/);
  if (match) return match[1];
  
  const stateMatch = text.match(/State:\s*([A-Z]{2})/i);
  if (stateMatch) return stateMatch[1];
  
  return null;
}

function extractZip(text) {
  const match = text.match(/\b(\d{5}(?:-\d{4})?)\b/);
  return match ? match[1] : null;
}

function extractPrice(text, keywords) {
  for (const keyword of keywords) {
    const pattern = new RegExp(`${keyword}[:\\s]*\\$?([\\d,]+)`, 'i');
    const match = text.match(pattern);
    if (match) {
      return parseInt(match[1].replace(/,/g, ''));
    }
  }
  return null;
}

function extractNumber(text, keywords) {
  for (const keyword of keywords) {
    const pattern = new RegExp(`(\\d+)\\s*${keyword}`, 'i');
    const match = text.match(pattern);
    if (match) {
      return parseInt(match[1]);
    }
  }
  return null;
}

function extractYear(text) {
  const match = text.match(/(?:built|year):\s*(\d{4})/i);
  return match ? parseInt(match[1]) : null;
}

function extractPropertyType(text) {
  const types = ['Single Family', 'Multi-Family', 'Condo', 'Townhouse', 'Mobile Home'];
  for (const type of types) {
    if (text.toLowerCase().includes(type.toLowerCase())) {
      return type;
    }
  }
  return 'Unknown';
}

function extractCondition(text) {
  const conditions = {
    'distressed': 'Distressed',
    'needs work': 'Needs Work',
    'fixer': 'Fixer Upper',
    'as-is': 'As-Is',
    'foreclosure': 'Foreclosure',
    'probate': 'Probate',
    'good condition': 'Good',
    'excellent': 'Excellent'
  };
  
  for (const [keyword, condition] of Object.entries(conditions)) {
    if (text.toLowerCase().includes(keyword)) {
      return condition;
    }
  }
  
  return 'Unknown';
}

function extractSellerName(text) {
  const patterns = [
    /(?:Seller|Owner|Contact):\s*([A-Za-z\s]+)/i,
    /From:\s*([A-Za-z\s]+)/i
  ];
  
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      return match[1].trim();
    }
  }
  
  return null;
}

function extractPhone(text) {
  const match = text.match(/(\d{3}[-.\s]?\d{3}[-.\s]?\d{4})/);
  return match ? match[1] : null;
}

function extractEmail(text) {
  const match = text.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
}

function extractMotivation(text) {
  const motivations = {
    'divorce': 'Divorce',
    'foreclosure': 'Foreclosure',
    'probate': 'Probate',
    'job loss': 'Job Loss',
    'relocation': 'Relocation',
    'inherited': 'Inherited',
    'tired landlord': 'Tired Landlord',
    'financial hardship': 'Financial Hardship'
  };
  
  for (const [keyword, motivation] of Object.entries(motivations)) {
    if (text.toLowerCase().includes(keyword)) {
      return motivation;
    }
  }
  
  return 'Unknown';
}

function extractTimeline(text) {
  if (text.toLowerCase().includes('asap') || text.toLowerCase().includes('immediately')) {
    return 'ASAP';
  }
  if (text.toLowerCase().includes('30 days')) {
    return '30 days';
  }
  if (text.toLowerCase().includes('60 days')) {
    return '60 days';
  }
  if (text.toLowerCase().includes('90 days')) {
    return '90 days';
  }
  return 'Flexible';
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

function getOrCreateLabel(labelName) {
  let label = GmailApp.getUserLabelByName(labelName);
  if (!label) {
    label = GmailApp.createLabel(labelName);
  }
  return label;
}

function sendErrorNotification(message, error) {
  const subject = '🚨 Lead Email Parser Error';
  const body = `
Error processing lead email:

Error: ${error.message}
Stack: ${error.stack}

${message ? `Email Subject: ${message.getSubject()}` : 'No message context'}
${message ? `Email From: ${message.getFrom()}` : ''}

Time: ${new Date().toISOString()}
  `;
  
  GmailApp.sendEmail('info@infinityxone@gmail.com', subject, body);
}

/**
 * Manual test function
 */
function testParser() {
  const testEmail = `
New Distressed Property Lead

Address: 123 Main Street
City: Orlando
State: FL
Zip: 32801

Asking Price: $250,000
Estimated Value: $350,000
Mortgage: $180,000

Bedrooms: 3
Bathrooms: 2
Square Feet: 1,800
Year Built: 1995
Property Type: Single Family
Condition: Needs Work

Seller: John Smith
Phone: 407-555-1234
Email: john.smith@email.com
Motivation: Foreclosure
Timeline: 30 days

Notes: Seller is motivated, property needs cosmetic repairs, great neighborhood.
  `;
  
  // Create mock message object
  const mockMessage = {
    getSubject: () => 'New Distressed Property Lead',
    getPlainBody: () => testEmail,
    getFrom: () => 'leads@example.com',
    getDate: () => new Date()
  };
  
  const leadData = parseLeadEmail(mockMessage);
  Logger.log(JSON.stringify(leadData, null, 2));
}
