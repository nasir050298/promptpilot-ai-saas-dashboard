import { Link, useParams } from 'react-router-dom';
import { tools } from '../../data/mockData';
import ToolRunner from '../../components/tools/ToolRunner';
import { Icon } from '../../components/ui/Icons';
export default function Tools(){const {id}=useParams(); const selected=tools.find(t=>t.id===id); if(selected) return <ToolRunner tool={selected}/>; return <div><span className="badge">AI Tools</span><h2 className="mt-3 text-4xl font-black">Choose an AI tool</h2><div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{tools.map(t=><Link to={`/dashboard/tools/${t.id}`} key={t.id} className="card p-6 transition hover:-translate-y-1 hover:border-teal-400"><div className="rounded-2xl bg-teal-500/10 p-3 text-teal-500 w-fit"><Icon name={t.icon}/></div><p className="badge mt-5">{t.category}</p><h3 className="mt-3 text-xl font-black">{t.name}</h3><p className="mt-2 text-slate-500">{t.description}</p></Link>)}</div></div>}
