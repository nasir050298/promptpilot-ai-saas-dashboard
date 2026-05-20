export type Role = 'user' | 'admin';
export type Plan = 'Free' | 'Pro' | 'Business';
export interface User { id: string; name: string; email: string; role: Role; plan: Plan; status: 'Active'|'Suspended'; avatar?: string; }
export interface Tool { id: string; name: string; category: string; description: string; icon: string; favorite?: boolean; }
export interface SavedOutput { id: string; tool: string; title: string; content: string; words: number; createdAt: string; favorite?: boolean; }
export interface DocumentItem { id: string; name: string; type: string; size: string; status: 'Ready'|'Processing'|'Failed'; summary: string; }
export interface Feedback { id: string; name: string; email: string; category: string; priority: string; message: string; status: string; }
