import { DocumentItem, Feedback, SavedOutput, Tool, User } from '../types';

export const tools: Tool[] = [
  { id: 'content-generator', name: 'AI Content Generator', category: 'Writing', description: 'Generate articles, landing copy, and long-form content.', icon: 'Sparkles', favorite: true },
  { id: 'summarizer', name: 'Text Summarizer', category: 'Productivity', description: 'Turn long text into clear summaries and key points.', icon: 'FileText', favorite: true },
  { id: 'rewriter', name: 'Text Rewriter', category: 'Writing', description: 'Rewrite content with improved clarity and tone.', icon: 'RefreshCcw' },
  { id: 'email-writer', name: 'Email Writer', category: 'Business', description: 'Draft professional emails for work, study, and clients.', icon: 'Mail' },
  { id: 'blog-ideas', name: 'Blog Idea Generator', category: 'Marketing', description: 'Generate SEO-friendly blog ideas and outlines.', icon: 'Lightbulb' },
  { id: 'social-caption', name: 'Social Media Caption', category: 'Marketing', description: 'Create captions for Facebook, LinkedIn, Instagram, and X.', icon: 'MessageSquare' },
  { id: 'product-description', name: 'Product Description', category: 'E-commerce', description: 'Write persuasive product descriptions and features.', icon: 'ShoppingBag' },
  { id: 'resume-bullets', name: 'Resume Bullet Improver', category: 'Career', description: 'Improve resume bullet points with measurable impact.', icon: 'Briefcase' },
  { id: 'grammar-improver', name: 'Grammar Improver', category: 'Writing', description: 'Correct grammar and make writing smoother.', icon: 'CheckCircle2' },
  { id: 'code-explainer', name: 'Code Explainer', category: 'Developer', description: 'Explain code snippets in simple and technical language.', icon: 'Code2' },
  { id: 'document-qa', name: 'Document Q&A', category: 'Documents', description: 'Ask questions about uploaded documents and notes.', icon: 'FileQuestion' },
];

export const savedOutputs: SavedOutput[] = [
  { id: 's1', tool: 'Email Writer', title: 'Professor Contact Email', content: 'Dear Professor, I hope you are doing well...', words: 214, createdAt: '2026-05-18', favorite: true },
  { id: 's2', tool: 'Summarizer', title: 'Research Paper Summary', content: 'This paper focuses on efficient AI systems...', words: 352, createdAt: '2026-05-17' },
  { id: 's3', tool: 'Product Description', title: 'Smart Watch Product Copy', content: 'Experience powerful tracking in a slim design...', words: 128, createdAt: '2026-05-15' },
];

export const documents: DocumentItem[] = [
  { id: 'd1', name: 'AI Assignment Report.pdf', type: 'PDF', size: '2.4 MB', status: 'Ready', summary: 'A structured report covering methodology, dataset, experiments, results, and ethics.' },
  { id: 'd2', name: 'Marketing Plan.docx', type: 'DOCX', size: '846 KB', status: 'Processing', summary: 'Processing document summary...' },
  { id: 'd3', name: 'Meeting Notes.txt', type: 'TXT', size: '42 KB', status: 'Ready', summary: 'Meeting notes include campaign timeline, budget, and action points.' },
];

export const users: User[] = [
  { id: 'u1', name: 'Admin User', email: 'admin@promptpilot.com', role: 'admin', plan: 'Business', status: 'Active' },
  { id: 'u2', name: 'Demo User', email: 'user@promptpilot.com', role: 'user', plan: 'Pro', status: 'Active' },
  { id: 'u3', name: 'Sarah Client', email: 'sarah@example.com', role: 'user', plan: 'Free', status: 'Active' },
  { id: 'u4', name: 'Mark Studio', email: 'mark@example.com', role: 'user', plan: 'Business', status: 'Suspended' },
];

export const feedback: Feedback[] = [
  { id: 'f1', name: 'Demo User', email: 'user@promptpilot.com', category: 'Feature Request', priority: 'Medium', message: 'Please add export to DOCX.', status: 'Open' },
  { id: 'f2', name: 'Sarah Client', email: 'sarah@example.com', category: 'Bug Report', priority: 'High', message: 'Billing page needs better invoice download.', status: 'In Review' },
];

export const usageData = [
  { month: 'Jan', generations: 420, words: 18000, revenue: 1200 },
  { month: 'Feb', generations: 620, words: 24000, revenue: 1800 },
  { month: 'Mar', generations: 840, words: 35500, revenue: 2400 },
  { month: 'Apr', generations: 1120, words: 46000, revenue: 3100 },
  { month: 'May', generations: 1480, words: 61000, revenue: 4200 },
  { month: 'Jun', generations: 1710, words: 78000, revenue: 5100 },
];

export const toolUsage = [
  { name: 'Content', value: 34 }, { name: 'Summaries', value: 24 }, { name: 'Email', value: 18 }, { name: 'Social', value: 14 }, { name: 'Docs', value: 10 },
];
