import { Icon } from './Icons';
export default function EmptyState({ title='Nothing here', text='Try changing filters or create something new.' }) { return <div className="card p-10 text-center"><Icon name="Inbox" className="mx-auto h-12 w-12 text-slate-400"/><h3 className="mt-4 text-xl font-bold">{title}</h3><p className="mt-2 text-slate-500 dark:text-slate-400">{text}</p></div> }
