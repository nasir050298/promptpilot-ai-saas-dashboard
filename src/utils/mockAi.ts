export function generateMockAI(tool: string, input: string, tone = 'Professional', length = 'Medium') {
  const cleaned = input.trim() || 'your topic';
  return `Generated with ${tool}\n\nTone: ${tone}\nLength: ${length}\n\nHere is a polished AI-assisted output based on: "${cleaned}".\n\n1. Clear main message: ${cleaned}\n2. Improved structure with stronger opening, useful details, and a confident closing.\n3. Professional wording that is easy to read and ready to customize.\n\nYou can copy, save, or rewrite this response depending on your goal.`;
}
export const countWords = (text: string) => text.trim() ? text.trim().split(/\s+/).length : 0;
