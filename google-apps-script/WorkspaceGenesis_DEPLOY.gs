/**
 * InfinityX Workspace Genesis
 * Creates Drive hierarchy, Master Production Sheet, System Operations Calendar
 * Deploy at: https://script.google.com
 */

function workspaceGenesis() {
  Logger.log('🚀 InfinityX Workspace Genesis - Starting...');
  
  // Step 1: Create Drive Hierarchy
  const driveStructure = createDriveHierarchy();
  Logger.log('✅ Drive hierarchy created');
  
  // Step 2: Create Master Production Sheet
  const sheetUrl = createMasterProductionSheet();
  Logger.log('✅ Master Production Sheet created: ' + sheetUrl);
  
  // Step 3: Create System Operations Calendar
  const calendarId = createSystemOperationsCalendar();
  Logger.log('✅ System Operations Calendar created: ' + calendarId);
  
  // Step 4: Set up triggers
  setupTriggers();
  Logger.log('✅ Triggers configured');
  
  Logger.log('🎉 Workspace Genesis Complete!');
  
  return {
    drive_folder: driveStructure.url,
    sheet_url: sheetUrl,
    calendar_id: calendarId,
    status: 'complete'
  };
}

function createDriveHierarchy() {
  // Create main Intelligence_Engine folder
  let mainFolder;
  const existingFolders = DriveApp.getFoldersByName('Intelligence_Engine');
  
  if (existingFolders.hasNext()) {
    mainFolder = existingFolders.next();
    Logger.log('Using existing Intelligence_Engine folder');
  } else {
    mainFolder = DriveApp.createFolder('Intelligence_Engine');
    Logger.log('Created Intelligence_Engine folder');
  }
  
  // Create subfolders
  const subfolders = ['Input', 'Analysis', 'Output'];
  subfolders.forEach(function(name) {
    const existing = mainFolder.getFoldersByName(name);
    if (!existing.hasNext()) {
      mainFolder.createFolder(name);
      Logger.log('Created subfolder: ' + name);
    }
  });
  
  return {
    url: mainFolder.getUrl(),
    id: mainFolder.getId()
  };
}

function createMasterProductionSheet() {
  // Check if sheet already exists
  const existingFiles = DriveApp.getFilesByName('InfinityX Master Production Sheet');
  if (existingFiles.hasNext()) {
    const file = existingFiles.next();
    Logger.log('Using existing Master Production Sheet');
    return SpreadsheetApp.openById(file.getId()).getUrl();
  }
  
  // Create new spreadsheet
  const ss = SpreadsheetApp.create('InfinityX Master Production Sheet');
  const sheet = ss.getActiveSheet();
  sheet.setName('Production Log');
  
  // Set up headers
  const headers = [
    'Timestamp', 'Action', 'Industry', 'Lead Source', 'Property Address',
    'Owner Name', 'Distress Score', 'Equity', 'Outreach Method', 
    'Response', 'Status', 'ROI', 'Notes'
  ];
  
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  
  // Format header row (Neon Pulse theme)
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setBackground('#000000');
  headerRange.setFontColor('#00E5FF');
  headerRange.setFontWeight('bold');
  headerRange.setFontSize(11);
  
  // Set column widths
  for (let i = 1; i <= headers.length; i++) {
    sheet.setColumnWidth(i, 150);
  }
  
  // Freeze header row
  sheet.setFrozenRows(1);
  
  // Add sample data
  const sampleData = [
    [
      new Date(),
      'Lead Discovered',
      'Real Estate',
      'HOA Portal - St. Lucie',
      '123 Ocean Blvd, Port St. Lucie, FL',
      'John Smith',
      85,
      50000,
      'SMS',
      'Pending',
      'Active',
      0,
      'High-value lead - special assessment unpaid 60 days'
    ]
  ];
  
  sheet.getRange(2, 1, 1, headers.length).setValues(sampleData);
  
  Logger.log('Master Production Sheet created: ' + ss.getUrl());
  return ss.getUrl();
}

function createSystemOperationsCalendar() {
  // Check if calendar already exists
  const calendars = CalendarApp.getOwnedCalendarsByName('InfinityX System Operations');
  if (calendars.length > 0) {
    Logger.log('Using existing System Operations Calendar');
    return calendars[0].getId();
  }
  
  // Create new calendar
  const calendar = CalendarApp.createCalendar('InfinityX System Operations', {
    summary: 'Automated system events, lead discoveries, and appointments',
    timeZone: 'America/New_York',
    color: CalendarApp.Color.BLUE
  });
  
  // Add initial event
  const now = new Date();
  const endTime = new Date(now.getTime() + (30 * 60 * 1000));
  calendar.createEvent(
    '🚀 InfinityX System Activated',
    now,
    endTime,
    {
      description: 'Sovereign Wealth Engine is now operational. Workspace Genesis complete.'
    }
  );
  
  Logger.log('System Operations Calendar created: ' + calendar.getId());
  return calendar.getId();
}

function logSystemEvent(eventType, details) {
  const calendarId = PropertiesService.getScriptProperties().getProperty('CALENDAR_ID');
  if (!calendarId) {
    Logger.log('Calendar ID not set in script properties');
    return;
  }
  
  const calendar = CalendarApp.getCalendarById(calendarId);
  if (!calendar) {
    Logger.log('Calendar not found: ' + calendarId);
    return;
  }
  
  let title = '';
  let description = '';
  const startTime = new Date();
  const endTime = new Date(startTime.getTime() + (30 * 60 * 1000));
  
  switch(eventType) {
    case 'lead_discovered':
      title = '🎯 High-Value Lead: ' + (details.address || 'Unknown');
      description = `Distress Score: ${details.distress_score || 0}%\nEquity: $${details.equity || 0}\nSource: ${details.source || 'Unknown'}`;
      break;
    case 'alpha_strike':
      title = '⚡ Alpha Strike: ' + (details.count || 0) + ' leads released';
      description = `Total Equity: $${details.total_equity || 0}\nSent to: ${details.recipients || 'Unknown'}`;
      break;
    case 'scraper_run':
      title = '🔍 Scraper Run: ' + (details.source || 'Unknown');
      description = `Leads Found: ${details.count || 0}\nDuration: ${details.duration || 0}s`;
      break;
    case 'appointment':
      title = '📞 Appointment: ' + (details.owner_name || 'Unknown');
      description = `Property: ${details.address || 'Unknown'}\nPhone: ${details.phone || 'Unknown'}\nType: ${details.type || 'Unknown'}`;
      if (details.start_time) {
        startTime.setTime(new Date(details.start_time).getTime());
      }
      if (details.end_time) {
        endTime.setTime(new Date(details.end_time).getTime());
      }
      break;
  }
  
  calendar.createEvent(title, startTime, endTime, {description: description});
  Logger.log('Event logged: ' + title);
}

function syncFromBigQuery() {
  // This function would sync data from BigQuery to the Master Production Sheet
  // Requires enabling BigQuery API in Apps Script
  Logger.log('BigQuery sync triggered (implementation pending)');
}

function setupTriggers() {
  // Delete existing triggers to avoid duplicates
  const triggers = ScriptApp.getProjectTriggers();
  triggers.forEach(function(trigger) {
    ScriptApp.deleteTrigger(trigger);
  });
  
  // Set up hourly BigQuery sync trigger
  ScriptApp.newTrigger('syncFromBigQuery')
    .timeBased()
    .everyHours(1)
    .create();
  
  Logger.log('Triggers set up successfully');
}

// Web app endpoint for receiving system events
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    logSystemEvent(data.event_type, data.details || {});
    
    return ContentService.createTextOutput(JSON.stringify({
      status: 'success',
      message: 'Event logged'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    Logger.log('Error in doPost: ' + error.toString());
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    service: 'InfinityX Workspace Genesis',
    version: 'final-production-v1.0',
    endpoints: {
      'POST /': 'Log system event',
      'GET /': 'Service info'
    }
  })).setMimeType(ContentService.MimeType.JSON);
}

// Manual execution function
function runGenesis() {
  const result = workspaceGenesis();
  Logger.log(JSON.stringify(result, null, 2));
}
