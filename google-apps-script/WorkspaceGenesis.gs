/**
 * SHOT 1: Workspace Genesis
 * Google Apps Script to create complete Google Workspace hierarchy
 * 
 * Run this script from: https://script.google.com
 * Authorize: Drive, Sheets, Keep, Tasks APIs
 */

function workspaceGenesis() {
  Logger.log('🚀 Starting Workspace Genesis...');
  
  // Step 1: Create Drive Hierarchy
  createDriveHierarchy();
  
  // Step 2: Create Master Google Sheet
  createMasterSheet();
  
  // Step 3: Set up Keep & Tasks labels
  setupLabels();
  
  Logger.log('✅ Workspace Genesis Complete!');
}

/**
 * Create Google Drive folder hierarchy
 */
function createDriveHierarchy() {
  Logger.log('📁 Creating Drive hierarchy...');
  
  // Get or create root folder
  const rootFolderName = 'Intelligence_Engine';
  let rootFolder = getFolderByName(rootFolderName);
  
  if (!rootFolder) {
    rootFolder = DriveApp.createFolder(rootFolderName);
    Logger.log(`✅ Created root folder: ${rootFolderName}`);
  } else {
    Logger.log(`📁 Root folder exists: ${rootFolderName}`);
  }
  
  // Create subfolders
  const subfolders = ['Input', 'Analysis', 'Output'];
  
  subfolders.forEach(subfolder => {
    let folder = getFolderByName(subfolder, rootFolder);
    if (!folder) {
      folder = rootFolder.createFolder(subfolder);
      Logger.log(`✅ Created subfolder: ${subfolder}`);
    } else {
      Logger.log(`📁 Subfolder exists: ${subfolder}`);
    }
    
    // Add description
    if (subfolder === 'Input') {
      folder.setDescription('Incoming leads from all sources');
    } else if (subfolder === 'Analysis') {
      folder.setDescription('AI analysis and scoring results');
    } else if (subfolder === 'Output') {
      folder.setDescription('Final reports and deliverables');
    }
  });
  
  // Create sub-subfolders in Input
  const inputFolder = getFolderByName('Input', rootFolder);
  const inputSubfolders = ['Leads', 'Documents', 'Photos'];
  
  inputSubfolders.forEach(subfolder => {
    let folder = getFolderByName(subfolder, inputFolder);
    if (!folder) {
      folder = inputFolder.createFolder(subfolder);
      Logger.log(`✅ Created Input/${subfolder}`);
    }
  });
  
  Logger.log('✅ Drive hierarchy complete');
}

/**
 * Create Master Google Sheet: "Global Intelligence Hub"
 */
function createMasterSheet() {
  Logger.log('📊 Creating Master Sheet...');
  
  const sheetName = 'Global Intelligence Hub';
  
  // Check if sheet exists
  const files = DriveApp.getFilesByName(sheetName);
  if (files.hasNext()) {
    Logger.log(`📊 Sheet already exists: ${sheetName}`);
    const sheet = SpreadsheetApp.openById(files.next().getId());
    Logger.log(`🔗 Sheet URL: ${sheet.getUrl()}`);
    return;
  }
  
  // Create new spreadsheet
  const ss = SpreadsheetApp.create(sheetName);
  const sheet = ss.getActiveSheet();
  sheet.setName('Leads Production');
  
  // Set up headers
  const headers = [
    'ID',
    'Timestamp',
    'Industry',
    'Sub_Industry',
    'Lead_Source',
    'Company_Name',
    'Contact_Name',
    'Email',
    'Phone',
    'Address',
    'City',
    'State',
    'Zip',
    'Distress_Score',
    'AI_Valuation',
    'Equity_Estimate',
    'Motivation',
    'Timeline',
    'Outreach_Status',
    'Last_Contacted',
    'Next_Follow_Up',
    'Notes',
    'Assigned_To'
  ];
  
  // Write headers
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  
  // Format header row
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setBackground('#000000');
  headerRange.setFontColor('#00E5FF');
  headerRange.setFontWeight('bold');
  headerRange.setFontSize(11);
  headerRange.setHorizontalAlignment('center');
  
  // Freeze header row
  sheet.setFrozenRows(1);
  
  // Auto-resize columns
  for (let i = 1; i <= headers.length; i++) {
    sheet.autoResizeColumn(i);
  }
  
  // Add data validation for Outreach_Status
  const statusRange = sheet.getRange(2, 19, 1000, 1); // Column S (Outreach_Status)
  const statusRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(['New', 'Contacted', 'Responded', 'Meeting_Scheduled', 'Proposal_Sent', 'Closed', 'Dead'], true)
    .setAllowInvalid(false)
    .build();
  statusRange.setDataValidation(statusRule);
  
  // Add conditional formatting for Distress_Score
  const scoreRange = sheet.getRange(2, 14, 1000, 1); // Column N (Distress_Score)
  
  // High score (80-100): Green
  const highScoreRule = SpreadsheetApp.newConditionalFormatRule()
    .whenNumberGreaterThanOrEqualTo(80)
    .setBackground('#39FF14')
    .setFontColor('#000000')
    .setRanges([scoreRange])
    .build();
  
  // Medium score (60-79): Blue
  const medScoreRule = SpreadsheetApp.newConditionalFormatRule()
    .whenNumberBetween(60, 79)
    .setBackground('#00E5FF')
    .setFontColor('#000000')
    .setRanges([scoreRange])
    .build();
  
  // Low score (0-59): Red
  const lowScoreRule = SpreadsheetApp.newConditionalFormatRule()
    .whenNumberLessThan(60)
    .setBackground('#FF3366')
    .setFontColor('#FFFFFF')
    .setRanges([scoreRange])
    .build();
  
  sheet.setConditionalFormatRules([highScoreRule, medScoreRule, lowScoreRule]);
  
  // Move to Intelligence_Engine folder
  const rootFolder = getFolderByName('Intelligence_Engine');
  if (rootFolder) {
    const file = DriveApp.getFileById(ss.getId());
    file.moveTo(rootFolder);
  }
  
  Logger.log(`✅ Master Sheet created: ${ss.getUrl()}`);
  Logger.log(`📊 Sheet ID: ${ss.getId()}`);
  
  // Set up Apps Script trigger for new rows
  setupSheetTrigger(ss.getId());
}

/**
 * Set up Apps Script trigger for new rows
 */
function setupSheetTrigger(spreadsheetId) {
  Logger.log('⚡ Setting up sheet trigger...');
  
  // Delete existing triggers
  const triggers = ScriptApp.getProjectTriggers();
  triggers.forEach(trigger => {
    if (trigger.getHandlerFunction() === 'onNewLeadRow') {
      ScriptApp.deleteTrigger(trigger);
    }
  });
  
  // Create new trigger
  ScriptApp.newTrigger('onNewLeadRow')
    .forSpreadsheet(spreadsheetId)
    .onFormSubmit()
    .create();
  
  Logger.log('✅ Trigger created: onNewLeadRow');
}

/**
 * Trigger function for new rows (to be implemented in Shot 2)
 */
function onNewLeadRow(e) {
  // This will be implemented in Shot 2 with Vertex AI integration
  Logger.log('🆕 New lead row detected');
}

/**
 * Set up Google Keep and Tasks labels
 */
function setupLabels() {
  Logger.log('🏷️ Setting up Keep & Tasks labels...');
  
  // Note: Google Keep and Tasks don't have direct Apps Script APIs
  // These need to be created manually or via Google Workspace Admin API
  
  Logger.log('⚠️ Manual step required:');
  Logger.log('  1. Open Google Keep: https://keep.google.com');
  Logger.log('  2. Create label: "System_Alerts"');
  Logger.log('  3. Create label: "High_Value_Leads"');
  Logger.log('');
  Logger.log('  4. Open Google Tasks: https://tasks.google.com');
  Logger.log('  5. Create list: "System_Alerts"');
  Logger.log('  6. Create list: "High_Value_Leads"');
}

/**
 * Helper: Get folder by name
 */
function getFolderByName(name, parentFolder) {
  const folders = parentFolder ? parentFolder.getFoldersByName(name) : DriveApp.getFoldersByName(name);
  return folders.hasNext() ? folders.next() : null;
}

/**
 * Test function to verify setup
 */
function testWorkspaceGenesis() {
  Logger.log('🧪 Testing Workspace Genesis...');
  
  // Check Drive hierarchy
  const rootFolder = getFolderByName('Intelligence_Engine');
  if (rootFolder) {
    Logger.log('✅ Root folder exists');
    
    const subfolders = ['Input', 'Analysis', 'Output'];
    subfolders.forEach(subfolder => {
      const folder = getFolderByName(subfolder, rootFolder);
      if (folder) {
        Logger.log(`✅ ${subfolder} folder exists`);
      } else {
        Logger.log(`❌ ${subfolder} folder missing`);
      }
    });
  } else {
    Logger.log('❌ Root folder missing');
  }
  
  // Check Master Sheet
  const files = DriveApp.getFilesByName('Global Intelligence Hub');
  if (files.hasNext()) {
    Logger.log('✅ Master Sheet exists');
    const sheet = SpreadsheetApp.openById(files.next().getId());
    Logger.log(`🔗 ${sheet.getUrl()}`);
  } else {
    Logger.log('❌ Master Sheet missing');
  }
  
  Logger.log('🧪 Test complete');
}
