# Complete Lead Workflow - TODO

## Phase 1: Database Schema
- [ ] Add leads table (name, company, title, email, phone, source, status, userId)
- [ ] Add calendar_events table (title, description, startTime, endTime, leadId, userId)
- [ ] Add keep_notes table (title, content, leadId, userId)
- [ ] Add workflow_logs table (action, status, leadId, userId, timestamp)
- [ ] Push schema to database

## Phase 2: tRPC Procedures
- [ ] Create lead.create procedure
- [ ] Create lead.list procedure
- [ ] Create lead.update procedure
- [ ] Create lead.delete procedure
- [ ] Create calendar.createEvent procedure
- [ ] Create calendar.listEvents procedure
- [ ] Create keep.createNote procedure
- [ ] Create keep.listNotes procedure
- [ ] Create workflow.orchestrate procedure (Echo)

## Phase 3: Lead Scraper → CRM
- [ ] Update Lead Scraper to save results to database
- [ ] Add "Import to CRM" button in scraper results
- [ ] Auto-assign leads to user
- [ ] Show success notification
- [ ] Update CRM page to display imported leads

## Phase 4: CRM → Calendar
- [ ] Add "Schedule Follow-up" button in CRM
- [ ] Auto-create calendar event from lead data
- [ ] Sync with Google Calendar API
- [ ] Show event in Calendar page
- [ ] Link event back to lead in CRM

## Phase 5: CRM → Google Keep
- [ ] Add "Create Note" button in CRM
- [ ] Auto-generate note with lead details
- [ ] Sync with Google Keep API
- [ ] Show note in Workspace page
- [ ] Link note back to lead in CRM

## Phase 6: Echo Orchestration
- [ ] Build full auto workflow (scrape → CRM → calendar → keep)
- [ ] Build hybrid workflow (user confirms each step)
- [ ] Build manual workflow (user triggers each step)
- [ ] Add workflow mode toggle in Settings
- [ ] Echo voice commands for workflow control

## Phase 7: Tests (10 per component)
### Lead Scraper Tests
- [ ] Test scraping with valid industry/location
- [ ] Test scraping with invalid inputs
- [ ] Test social media platform selection
- [ ] Test government data toggle
- [ ] Test results display
- [ ] Test export to CSV
- [ ] Test save to Drive
- [ ] Test import to CRM
- [ ] Test multi-user isolation
- [ ] Test error handling

### CRM Tests
- [ ] Test lead creation
- [ ] Test lead listing
- [ ] Test lead update
- [ ] Test lead deletion
- [ ] Test status tracking
- [ ] Test schedule follow-up
- [ ] Test create note
- [ ] Test lead search/filter
- [ ] Test multi-user isolation
- [ ] Test error handling

### Calendar Tests
- [ ] Test event creation from lead
- [ ] Test event listing
- [ ] Test event update
- [ ] Test event deletion
- [ ] Test Google Calendar sync
- [ ] Test auto-scheduling
- [ ] Test event reminders
- [ ] Test event search
- [ ] Test multi-user isolation
- [ ] Test error handling

### Google Keep Tests
- [ ] Test note creation from lead
- [ ] Test note listing
- [ ] Test note update
- [ ] Test note deletion
- [ ] Test Google Keep sync
- [ ] Test auto-note generation
- [ ] Test note search
- [ ] Test note sharing
- [ ] Test multi-user isolation
- [ ] Test error handling

### Echo Orchestration Tests
- [ ] Test full auto workflow
- [ ] Test hybrid workflow
- [ ] Test manual workflow
- [ ] Test workflow mode switching
- [ ] Test voice commands
- [ ] Test error recovery
- [ ] Test workflow logging
- [ ] Test multi-step rollback
- [ ] Test multi-user isolation
- [ ] Test concurrent workflows

## Phase 8: Final Checkpoint
- [ ] Run all tests (50 total)
- [ ] Fix any failures
- [ ] Document workflow in README
- [ ] Create final checkpoint
- [ ] Deploy to Google Cloud


## NEW TOOLS REQUESTED
- [ ] Build AI Investment Calculator in /tools
- [ ] Add ROI calculator
- [ ] Add compound interest calculator
- [ ] Add portfolio analysis with AI insights
- [ ] Route all calculator results to Gmail
- [ ] Build Smart Notepad in /tools
- [ ] Add auto-save functionality
- [ ] Add Gmail export button
- [ ] Test both tools
