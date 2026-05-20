import { Icon } from './Icons';
export default function StatCard({ title, value, icon, trend }: {title:string; value:string; icon:string; trend?:string}) {
  return <div className="card p-6"><div className="flex items-center justify-between"><div><p className="text-sm text-slate-500 dark:text-slate-400">{title}</p><h3 className="mt-2 text-3xl font-black">{value}</h3>{trend && <p className="mt-2 text-sm font-semibold text-teal-500">{trend}</p>}</div><div className="rounded-2xl bg-teal-500/10 p-3 text-teal-500"><Icon name={icon}/></div></div></div>
}
