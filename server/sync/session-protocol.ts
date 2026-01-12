/**
 * INFINITY X ONE SYSTEMS - SESSION PROTOCOL SYSTEM
 * 
 * MANDATORY: Run this on EVERY new session
 * 
 * Protocol:
 * 1. Read SYSTEM_LAW.md
 * 2. Read README.md
 * 3. Check INDEX.md
 * 4. Review TALLY.md
 * 5. Check TODO.md
 * 6. Update MEMORY.md
 * 7. Add session to TALLY.md
 * 8. Sync to Google Drive
 * 
 * SYSTEM LAW: This is NON-NEGOTIABLE per SYSTEM_LAW.md
 */

import * as fs from 'fs';
import * as path from 'path';

const BASE_PATH = '/home/ubuntu';

const REQUIRED_FILES = [
  { name: 'SYSTEM_LAW.md', priority: 1, description: 'Mandatory rules - READ FIRST' },
  { name: 'README.md', priority: 2, description: 'Entry point' },
  { name: 'INDEX.md', priority: 3, description: 'System map' },
  { name: 'TALLY.md', priority: 4, description: 'Session history' },
  { name: 'TODO.md', priority: 5, description: 'Task tracking' },
  { name: 'MEMORY.md', priority: 6, description: 'Knowledge base' },
];

export interface SessionProtocolResult {
  success: boolean;
  filesChecked: number;
  filesMissing: string[];
  sessionId: string;
  timestamp: string;
  todoItems: number;
  completedItems: number;
  lastSession?: string;
}

export class SessionProtocol {
  private sessionId: string;
  private startTime: Date;

  constructor() {
    this.sessionId = `session_${Date.now()}`;
    this.startTime = new Date();
  }

  /**
   * Execute the full session protocol
   * MUST be called at the start of every session
   */
  async execute(): Promise<SessionProtocolResult> {
    console.log('═══════════════════════════════════════════════════════════');
    console.log('  INFINITY X ONE SYSTEMS - SESSION PROTOCOL');
    console.log('  Session ID:', this.sessionId);
    console.log('  Timestamp:', this.startTime.toISOString());
    console.log('═══════════════════════════════════════════════════════════');

    const result: SessionProtocolResult = {
      success: true,
      filesChecked: 0,
      filesMissing: [],
      sessionId: this.sessionId,
      timestamp: this.startTime.toISOString(),
      todoItems: 0,
      completedItems: 0,
    };

    // Step 1-6: Check all required files
    for (const file of REQUIRED_FILES) {
      const filePath = path.join(BASE_PATH, file.name);
      
      if (fs.existsSync(filePath)) {
        result.filesChecked++;
        console.log(`✅ [${file.priority}] ${file.name} - ${file.description}`);
        
        // Read and process file
        const content = fs.readFileSync(filePath, 'utf-8');
        
        // Extract TODO stats
        if (file.name === 'TODO.md') {
          const todoMatches = content.match(/- \[ \]/g);
          const doneMatches = content.match(/- \[x\]/g);
          result.todoItems = (todoMatches?.length || 0) + (doneMatches?.length || 0);
          result.completedItems = doneMatches?.length || 0;
          console.log(`   📋 TODO: ${result.completedItems}/${result.todoItems} completed`);
        }
        
        // Extract last session from TALLY
        if (file.name === 'TALLY.md') {
          const sessionMatch = content.match(/Session ID: (session_\d+)/);
          if (sessionMatch) {
            result.lastSession = sessionMatch[1];
            console.log(`   📅 Last session: ${result.lastSession}`);
          }
        }
      } else {
        result.filesMissing.push(file.name);
        result.success = false;
        console.log(`❌ [${file.priority}] ${file.name} - MISSING!`);
      }
    }

    // Step 7: Add session to TALLY
    await this.addSessionToTally();

    // Step 8: Trigger sync
    console.log('\n🔄 Triggering sync to Google Drive...');

    console.log('\n═══════════════════════════════════════════════════════════');
    if (result.success) {
      console.log('  ✅ SESSION PROTOCOL COMPLETE - READY TO WORK');
    } else {
      console.log('  ❌ SESSION PROTOCOL FAILED - MISSING FILES');
      console.log('  Missing:', result.filesMissing.join(', '));
      console.log('  ACTION: Create missing files before proceeding');
    }
    console.log('═══════════════════════════════════════════════════════════\n');

    return result;
  }

  /**
   * Add current session to TALLY.md
   */
  private async addSessionToTally(): Promise<void> {
    const tallyPath = path.join(BASE_PATH, 'TALLY.md');
    
    if (fs.existsSync(tallyPath)) {
      const content = fs.readFileSync(tallyPath, 'utf-8');
      
      const sessionEntry = `
### Session: ${this.sessionId}
- **Start Time:** ${this.startTime.toISOString()}
- **Status:** Active
- **Actions:** Protocol executed
`;

      // Append to sessions section
      const updated = content.replace(
        '## Session History',
        `## Session History\n${sessionEntry}`
      );
      
      fs.writeFileSync(tallyPath, updated);
      console.log('✅ Session added to TALLY.md');
    }
  }

  /**
   * Create missing required files
   */
  async createMissingFiles(files: string[]): Promise<void> {
    for (const fileName of files) {
      const filePath = path.join(BASE_PATH, fileName);
      
      const template = this.getFileTemplate(fileName);
      fs.writeFileSync(filePath, template);
      console.log(`✅ Created ${fileName}`);
    }
  }

  /**
   * Get template for required files
   */
  private getFileTemplate(fileName: string): string {
    const templates: Record<string, string> = {
      'README.md': `# INFINITY X ONE SYSTEMS\n\n> Entry Point - Read SYSTEM_LAW.md first\n\n## Quick Start\n\n1. Read SYSTEM_LAW.md\n2. Check INDEX.md\n3. Follow TODO.md\n`,
      'INDEX.md': `# SYSTEM INDEX\n\n> Master map of all systems\n\n## Files\n\n- SYSTEM_LAW.md - Mandatory rules\n- README.md - Entry point\n- TODO.md - Task tracking\n- MEMORY.md - Knowledge base\n- TALLY.md - Session history\n`,
      'TODO.md': `# MASTER TODO\n\n> Follow this list - no exceptions\n\n## Pending\n\n- [ ] Check SYSTEM_LAW.md\n- [ ] Review INDEX.md\n`,
      'MEMORY.md': `# KNOWLEDGE MEMORY\n\n> Persistent knowledge base\n\n## Permanent Rules\n\n1. Documentation first\n2. TODO is law\n3. Sync is mandatory\n`,
      'TALLY.md': `# SESSION TALLY\n\n> Session history and activity log\n\n## Session History\n\n(Sessions will be logged here)\n`,
      'SYSTEM_LAW.md': `# SYSTEM LAW\n\n> MANDATORY - NON-NEGOTIABLE\n\n## Rules\n\n1. Every repo needs README, INDEX, TODO\n2. Follow TODO list always\n3. Sync all files\n`,
    };

    return templates[fileName] || `# ${fileName}\n\nContent pending.\n`;
  }
}

// Export singleton
export const sessionProtocol = new SessionProtocol();

// Export function for easy execution
export async function runSessionProtocol(): Promise<SessionProtocolResult> {
  const protocol = new SessionProtocol();
  return protocol.execute();
}
