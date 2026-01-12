/**
 * INFINITY X ONE SYSTEMS - Smart Folder Organizer
 * Intelligently interprets user terminology/jargon/slang
 * Auto-corrects folder placement with FAANG enterprise-grade sync
 * Mandatory workspace drive clean system
 */

import { invokeLLM } from '../_core/llm';

// Folder taxonomy mapping
const FOLDER_TAXONOMY: Record<string, string[]> = {
  'Documents': ['doc', 'docs', 'document', 'documents', 'paper', 'papers', 'write', 'writing', 'text', 'txt', 'word', 'letter', 'memo', 'memos', 'notes', 'note'],
  'Spreadsheets': ['sheet', 'sheets', 'spreadsheet', 'spreadsheets', 'excel', 'xls', 'xlsx', 'csv', 'data', 'numbers', 'table', 'tables', 'calc', 'calculate'],
  'Presentations': ['ppt', 'pptx', 'slide', 'slides', 'presentation', 'presentations', 'deck', 'decks', 'pitch', 'keynote'],
  'Images': ['img', 'image', 'images', 'pic', 'pics', 'picture', 'pictures', 'photo', 'photos', 'screenshot', 'screenshots', 'graphic', 'graphics', 'visual', 'visuals'],
  'Videos': ['vid', 'video', 'videos', 'movie', 'movies', 'clip', 'clips', 'recording', 'recordings', 'mp4', 'mov', 'avi'],
  'Audio': ['audio', 'sound', 'sounds', 'music', 'mp3', 'wav', 'podcast', 'podcasts', 'voice', 'recording'],
  'Code': ['code', 'codes', 'script', 'scripts', 'program', 'programs', 'dev', 'development', 'source', 'src', 'repo', 'repos', 'git'],
  'Projects': ['project', 'projects', 'proj', 'initiative', 'initiatives', 'campaign', 'campaigns', 'work', 'works'],
  'Meetings': ['meeting', 'meetings', 'meet', 'call', 'calls', 'standup', 'standups', 'sync', 'syncs', 'huddle', 'huddles'],
  'Finance': ['finance', 'financial', 'money', 'budget', 'budgets', 'invoice', 'invoices', 'expense', 'expenses', 'receipt', 'receipts', 'tax', 'taxes'],
  'Legal': ['legal', 'contract', 'contracts', 'agreement', 'agreements', 'nda', 'ndas', 'terms', 'policy', 'policies', 'compliance'],
  'HR': ['hr', 'human resources', 'employee', 'employees', 'staff', 'hiring', 'recruit', 'recruiting', 'onboard', 'onboarding', 'payroll'],
  'Marketing': ['marketing', 'mktg', 'brand', 'branding', 'campaign', 'campaigns', 'social', 'ads', 'advertising', 'promo', 'promotion'],
  'Sales': ['sales', 'leads', 'lead', 'prospect', 'prospects', 'deal', 'deals', 'pipeline', 'crm', 'customer', 'customers', 'client', 'clients'],
  'Support': ['support', 'help', 'ticket', 'tickets', 'issue', 'issues', 'bug', 'bugs', 'feedback', 'complaint', 'complaints'],
  'Archive': ['archive', 'archives', 'old', 'backup', 'backups', 'legacy', 'deprecated', 'retired', 'historical'],
  'Trash': ['trash', 'delete', 'deleted', 'remove', 'removed', 'garbage', 'junk', 'temp', 'temporary'],
};

// Common slang/jargon mappings
const SLANG_MAPPINGS: Record<string, string> = {
  // Document slang
  'readme': 'Documents',
  'changelog': 'Documents',
  'todo': 'Documents',
  'spec': 'Documents',
  'specs': 'Documents',
  'rfc': 'Documents',
  'prd': 'Documents',
  'sow': 'Documents',
  
  // Code slang
  'pr': 'Code',
  'mr': 'Code',
  'commit': 'Code',
  'branch': 'Code',
  'hotfix': 'Code',
  'bugfix': 'Code',
  'feature': 'Code',
  'refactor': 'Code',
  'api': 'Code',
  'sdk': 'Code',
  'lib': 'Code',
  'module': 'Code',
  'component': 'Code',
  
  // Meeting slang
  'standup': 'Meetings',
  'retro': 'Meetings',
  'retrospective': 'Meetings',
  'sprint': 'Meetings',
  'planning': 'Meetings',
  'grooming': 'Meetings',
  'demo': 'Meetings',
  '1on1': 'Meetings',
  'one-on-one': 'Meetings',
  'all-hands': 'Meetings',
  'townhall': 'Meetings',
  
  // Finance slang
  'po': 'Finance',
  'purchase order': 'Finance',
  'p&l': 'Finance',
  'roi': 'Finance',
  'arpu': 'Finance',
  'mrr': 'Finance',
  'arr': 'Finance',
  'cac': 'Finance',
  'ltv': 'Finance',
  
  // Marketing slang
  'seo': 'Marketing',
  'sem': 'Marketing',
  'ppc': 'Marketing',
  'ctr': 'Marketing',
  'cpc': 'Marketing',
  'cpm': 'Marketing',
  'kpi': 'Marketing',
  'okr': 'Projects',
  
  // Misc
  'asap': 'Projects',
  'urgent': 'Projects',
  'priority': 'Projects',
  'blocker': 'Support',
  'critical': 'Support',
};

export interface FolderSuggestion {
  originalInput: string;
  suggestedFolder: string;
  confidence: number;
  reasoning: string;
  alternativeFolders: string[];
}

export interface OrganizationResult {
  success: boolean;
  organized: number;
  failed: number;
  suggestions: FolderSuggestion[];
  cleanupActions: string[];
}

/**
 * Analyze user input and suggest appropriate folder
 */
export async function analyzeAndSuggestFolder(
  userInput: string,
  fileName?: string,
  fileType?: string
): Promise<FolderSuggestion> {
  const input = userInput.toLowerCase().trim();
  
  // Step 1: Check direct slang mappings
  for (const [slang, folder] of Object.entries(SLANG_MAPPINGS)) {
    if (input.includes(slang)) {
      return {
        originalInput: userInput,
        suggestedFolder: folder,
        confidence: 0.9,
        reasoning: `Matched slang/jargon "${slang}" to ${folder}`,
        alternativeFolders: getRelatedFolders(folder),
      };
    }
  }
  
  // Step 2: Check taxonomy keywords
  for (const [folder, keywords] of Object.entries(FOLDER_TAXONOMY)) {
    for (const keyword of keywords) {
      if (input.includes(keyword)) {
        return {
          originalInput: userInput,
          suggestedFolder: folder,
          confidence: 0.85,
          reasoning: `Matched keyword "${keyword}" to ${folder}`,
          alternativeFolders: getRelatedFolders(folder),
        };
      }
    }
  }
  
  // Step 3: Check file extension if provided
  if (fileName) {
    const ext = fileName.split('.').pop()?.toLowerCase();
    const folderByExt = getFolderByExtension(ext || '');
    if (folderByExt) {
      return {
        originalInput: userInput,
        suggestedFolder: folderByExt,
        confidence: 0.95,
        reasoning: `Matched file extension ".${ext}" to ${folderByExt}`,
        alternativeFolders: getRelatedFolders(folderByExt),
      };
    }
  }
  
  // Step 4: Use LLM for complex interpretation
  try {
    const llmResult = await invokeLLM({
      messages: [
        {
          role: 'system',
          content: `You are a file organization assistant. Given user input, determine the most appropriate folder from this list: ${Object.keys(FOLDER_TAXONOMY).join(', ')}.
          
          Respond with JSON only:
          {
            "folder": "FolderName",
            "confidence": 0.0-1.0,
            "reasoning": "Brief explanation"
          }`,
        },
        {
          role: 'user',
          content: `User said: "${userInput}"${fileName ? ` for file: "${fileName}"` : ''}${fileType ? ` (type: ${fileType})` : ''}`,
        },
      ],
      response_format: {
        type: 'json_schema',
        json_schema: {
          name: 'folder_suggestion',
          strict: true,
          schema: {
            type: 'object',
            properties: {
              folder: { type: 'string' },
              confidence: { type: 'number' },
              reasoning: { type: 'string' },
            },
            required: ['folder', 'confidence', 'reasoning'],
            additionalProperties: false,
          },
        },
      },
    });
    
    const content = llmResult.choices[0].message.content;
    const parsed = JSON.parse(typeof content === 'string' ? content : '{}');
    return {
      originalInput: userInput,
      suggestedFolder: parsed.folder || 'Documents',
      confidence: parsed.confidence || 0.5,
      reasoning: parsed.reasoning || 'LLM interpretation',
      alternativeFolders: getRelatedFolders(parsed.folder || 'Documents'),
    };
  } catch (error) {
    // Fallback to Documents
    return {
      originalInput: userInput,
      suggestedFolder: 'Documents',
      confidence: 0.3,
      reasoning: 'Default fallback - could not determine specific folder',
      alternativeFolders: ['Projects', 'Archive'],
    };
  }
}

/**
 * Get folder by file extension
 */
function getFolderByExtension(ext: string): string | null {
  const extensionMap: Record<string, string> = {
    // Documents
    'doc': 'Documents', 'docx': 'Documents', 'txt': 'Documents', 'md': 'Documents',
    'pdf': 'Documents', 'rtf': 'Documents', 'odt': 'Documents',
    
    // Spreadsheets
    'xls': 'Spreadsheets', 'xlsx': 'Spreadsheets', 'csv': 'Spreadsheets',
    'numbers': 'Spreadsheets', 'ods': 'Spreadsheets',
    
    // Presentations
    'ppt': 'Presentations', 'pptx': 'Presentations', 'key': 'Presentations',
    'odp': 'Presentations',
    
    // Images
    'jpg': 'Images', 'jpeg': 'Images', 'png': 'Images', 'gif': 'Images',
    'svg': 'Images', 'webp': 'Images', 'ico': 'Images', 'bmp': 'Images',
    
    // Videos
    'mp4': 'Videos', 'mov': 'Videos', 'avi': 'Videos', 'mkv': 'Videos',
    'webm': 'Videos', 'wmv': 'Videos',
    
    // Audio
    'mp3': 'Audio', 'wav': 'Audio', 'm4a': 'Audio', 'flac': 'Audio',
    'aac': 'Audio', 'ogg': 'Audio',
    
    // Code
    'js': 'Code', 'ts': 'Code', 'jsx': 'Code', 'tsx': 'Code',
    'py': 'Code', 'java': 'Code', 'cpp': 'Code', 'c': 'Code',
    'go': 'Code', 'rs': 'Code', 'rb': 'Code', 'php': 'Code',
    'html': 'Code', 'css': 'Code', 'scss': 'Code', 'json': 'Code',
    'yaml': 'Code', 'yml': 'Code', 'xml': 'Code', 'sql': 'Code',
    'sh': 'Code', 'bash': 'Code', 'ps1': 'Code',
  };
  
  return extensionMap[ext] || null;
}

/**
 * Get related folders for alternatives
 */
function getRelatedFolders(folder: string): string[] {
  const relations: Record<string, string[]> = {
    'Documents': ['Projects', 'Archive'],
    'Spreadsheets': ['Finance', 'Data'],
    'Presentations': ['Marketing', 'Sales'],
    'Images': ['Marketing', 'Projects'],
    'Videos': ['Marketing', 'Meetings'],
    'Audio': ['Meetings', 'Marketing'],
    'Code': ['Projects', 'Archive'],
    'Projects': ['Documents', 'Code'],
    'Meetings': ['Projects', 'Documents'],
    'Finance': ['Legal', 'Documents'],
    'Legal': ['Finance', 'HR'],
    'HR': ['Legal', 'Documents'],
    'Marketing': ['Sales', 'Projects'],
    'Sales': ['Marketing', 'Finance'],
    'Support': ['Projects', 'Documents'],
    'Archive': ['Documents', 'Projects'],
    'Trash': ['Archive'],
  };
  
  return relations[folder] || ['Documents', 'Projects'];
}

/**
 * Perform workspace cleanup and organization
 */
export async function performWorkspaceCleanup(
  files: Array<{ name: string; path: string; type?: string }>
): Promise<OrganizationResult> {
  const suggestions: FolderSuggestion[] = [];
  const cleanupActions: string[] = [];
  let organized = 0;
  let failed = 0;
  
  for (const file of files) {
    try {
      const suggestion = await analyzeAndSuggestFolder(
        file.name,
        file.name,
        file.type
      );
      suggestions.push(suggestion);
      
      if (suggestion.confidence >= 0.7) {
        cleanupActions.push(`Move "${file.name}" to ${suggestion.suggestedFolder}/`);
        organized++;
      } else {
        cleanupActions.push(`Review "${file.name}" - suggested: ${suggestion.suggestedFolder} (low confidence)`);
      }
    } catch (error) {
      failed++;
      cleanupActions.push(`Failed to analyze "${file.name}"`);
    }
  }
  
  // Add general cleanup actions
  cleanupActions.push('Remove empty folders');
  cleanupActions.push('Archive files older than 90 days');
  cleanupActions.push('Deduplicate identical files');
  cleanupActions.push('Standardize naming conventions');
  
  return {
    success: failed === 0,
    organized,
    failed,
    suggestions,
    cleanupActions,
  };
}

/**
 * Auto-correct common naming mistakes
 */
export function autoCorrectFileName(fileName: string): string {
  let corrected = fileName;
  
  // Remove common problematic characters
  corrected = corrected.replace(/[<>:"/\\|?*]/g, '-');
  
  // Replace multiple spaces/dashes with single
  corrected = corrected.replace(/\s+/g, ' ').replace(/-+/g, '-');
  
  // Trim spaces and dashes from ends
  corrected = corrected.trim().replace(/^-+|-+$/g, '');
  
  // Capitalize first letter of each word (title case)
  corrected = corrected.replace(/\b\w/g, c => c.toUpperCase());
  
  return corrected;
}

export default {
  analyzeAndSuggestFolder,
  performWorkspaceCleanup,
  autoCorrectFileName,
  FOLDER_TAXONOMY,
  SLANG_MAPPINGS,
};
