import * as Icons from 'lucide-react';
export const Icon = ({ name, className='w-5 h-5' }: { name: string; className?: string }) => {
  const C = (Icons as any)[name] || Icons.Circle;
  return <C className={className} />;
};
