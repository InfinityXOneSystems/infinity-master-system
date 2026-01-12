/**
 * INFINITY X ONE SYSTEMS - PERSISTENT AUTO-SYNC SYSTEM
 * 
 * Automatically syncs all docs to:
 * - Google Drive (Infinity Workspace/System Index/)
 * - GitHub (index repo)
 * - Local machine (via OmniSync)
 * 
 * SYSTEM LAW: This is MANDATORY per SYSTEM_LAW.md
 */

import { exec } from 'child_process';
import { promisify } from 'util';
import * as fs from 'fs';
import * as path from 'path';

const execAsync = promisify(exec);

// Priority files that MUST be synced
const PRIORITY_FILES = [
  'SYSTEM_LAW.md',
  'README.md',
  'INDEX.md',
  'TODO.md',
  'MEMORY.md',
  'TALLY.md',
  'TABLE_OF_CONTENTS.md',
  'MASTER_REPO_INDEX.csv',
];

// Sync destinations
const SYNC_CONFIG = {
  googleDrive: {
    enabled: true,
    remotePath: 'Infinity Workspace/System Index/',
    configPath: '/home/ubuntu/.gdrive-rclone.ini',
  },
  github: {
    enabled: true,
    repo: 'InfinityXOneSystems/index',
    branch: 'main',
  },
  local: {
    enabled: true,
    path: '/home/ubuntu/',
  },
};

export class AutoSyncSystem {
  private syncInterval: NodeJS.Timeout | null = null;
  private lastSyncTime: Date | null = null;
  private syncInProgress = false;

  /**
   * Start the auto-sync daemon
   * Syncs every 5 minutes by default
   */
  start(intervalMs: number = 5 * 60 * 1000): void {
    if (this.syncInterval) {
      console.log('[AutoSync] Already running');
      return;
    }

    console.log('[AutoSync] Starting auto-sync daemon...');
    
    // Run immediately
    this.syncAll();
    
    // Then run on interval
    this.syncInterval = setInterval(() => {
      this.syncAll();
    }, intervalMs);
  }

  /**
   * Stop the auto-sync daemon
   */
  stop(): void {
    if (this.syncInterval) {
      clearInterval(this.syncInterval);
      this.syncInterval = null;
    }
    console.log('[AutoSync] Stopped');
  }

  /**
   * Sync all priority files to all destinations
   */
  async syncAll(): Promise<void> {
    if (this.syncInProgress) {
      console.log('[AutoSync] Sync already in progress, skipping...');
      return;
    }

    this.syncInProgress = true;
    console.log('[AutoSync] Starting full sync...');

    try {
      // Sync to Google Drive
      if (SYNC_CONFIG.googleDrive.enabled) {
        await this.syncToGoogleDrive();
      }

      // Sync to GitHub
      if (SYNC_CONFIG.github.enabled) {
        await this.syncToGitHub();
      }

      // Update sync timestamp
      this.lastSyncTime = new Date();
      await this.updateSyncLog();

      console.log('[AutoSync] Full sync completed at', this.lastSyncTime.toISOString());
    } catch (error) {
      console.error('[AutoSync] Sync failed:', error);
    } finally {
      this.syncInProgress = false;
    }
  }

  /**
   * Sync files to Google Drive
   */
  private async syncToGoogleDrive(): Promise<void> {
    console.log('[AutoSync] Syncing to Google Drive...');
    
    for (const file of PRIORITY_FILES) {
      const localPath = path.join(SYNC_CONFIG.local.path, file);
      
      if (fs.existsSync(localPath)) {
        const cmd = `rclone copy "${localPath}" "manus_google_drive:${SYNC_CONFIG.googleDrive.remotePath}" --config ${SYNC_CONFIG.googleDrive.configPath}`;
        
        try {
          await execAsync(cmd);
          console.log(`[AutoSync] Synced ${file} to Google Drive`);
        } catch (error) {
          console.error(`[AutoSync] Failed to sync ${file}:`, error);
        }
      }
    }
  }

  /**
   * Sync files to GitHub
   */
  private async syncToGitHub(): Promise<void> {
    console.log('[AutoSync] Syncing to GitHub...');
    
    const repoPath = `/home/ubuntu/github-sync/${SYNC_CONFIG.github.repo.split('/')[1]}`;
    
    try {
      // Clone or pull repo
      if (!fs.existsSync(repoPath)) {
        await execAsync(`gh repo clone ${SYNC_CONFIG.github.repo} ${repoPath}`);
      } else {
        await execAsync(`cd ${repoPath} && git pull`);
      }

      // Copy priority files
      for (const file of PRIORITY_FILES) {
        const localPath = path.join(SYNC_CONFIG.local.path, file);
        const repoFilePath = path.join(repoPath, file);
        
        if (fs.existsSync(localPath)) {
          fs.copyFileSync(localPath, repoFilePath);
        }
      }

      // Commit and push
      await execAsync(`cd ${repoPath} && git add -A && git commit -m "Auto-sync: ${new Date().toISOString()}" && git push`);
      console.log('[AutoSync] Pushed to GitHub');
    } catch (error) {
      console.error('[AutoSync] GitHub sync failed:', error);
    }
  }

  /**
   * Update the sync log in TALLY.md
   */
  private async updateSyncLog(): Promise<void> {
    const tallyPath = path.join(SYNC_CONFIG.local.path, 'TALLY.md');
    
    if (fs.existsSync(tallyPath)) {
      const content = fs.readFileSync(tallyPath, 'utf-8');
      const syncEntry = `\n| ${new Date().toISOString()} | Auto-Sync | ✅ Complete | Google Drive, GitHub |`;
      
      // Append to sync log section if exists
      if (content.includes('## Sync Log')) {
        const updated = content.replace('## Sync Log', `## Sync Log${syncEntry}`);
        fs.writeFileSync(tallyPath, updated);
      }
    }
  }

  /**
   * Manually trigger sync for a specific file
   */
  async syncFile(filePath: string): Promise<void> {
    console.log(`[AutoSync] Manual sync triggered for ${filePath}`);
    
    const fileName = path.basename(filePath);
    
    // Sync to Google Drive
    if (SYNC_CONFIG.googleDrive.enabled) {
      const cmd = `rclone copy "${filePath}" "manus_google_drive:${SYNC_CONFIG.googleDrive.remotePath}" --config ${SYNC_CONFIG.googleDrive.configPath}`;
      await execAsync(cmd);
    }

    console.log(`[AutoSync] ${fileName} synced`);
  }

  /**
   * Get sync status
   */
  getStatus(): {
    running: boolean;
    lastSync: Date | null;
    inProgress: boolean;
  } {
    return {
      running: this.syncInterval !== null,
      lastSync: this.lastSyncTime,
      inProgress: this.syncInProgress,
    };
  }
}

// Export singleton instance
export const autoSync = new AutoSyncSystem();

// Auto-start in production
if (process.env.NODE_ENV === 'production' || process.env.AUTO_SYNC === 'true') {
  autoSync.start();
  console.log('[AutoSync] Auto-sync daemon started automatically');
}
