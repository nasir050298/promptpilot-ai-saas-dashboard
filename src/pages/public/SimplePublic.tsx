import { Link } from 'react-router-dom';
import { tools } from '../../data/mockData';
const content:any={
 Features:['AI generation tools','Document upload mock UI','Usage analytics','Pricing and billing','Admin management','Reusable UI system'],
 FAQ:['Is this real AI? This frontend version uses mock AI output for portfolio demonstration.','Can I connect real AI API? Yes, add backend and OpenAI/Gemini API.','Is it responsive? Yes, it supports mobile, tablet, and desktop.'],
 Contact:['Contact form','Bug report form','Feature request form','Priority selector'],
};
export function Features(){return <Page title="SaaS Features" items={content.Features}/>}
export function ToolsPublic(){return <main className="mx-auto max-w-7xl px-5 py-20"><span className="badge">AI Tools</span><h1 className="mt-4 text-5xl font-black">Explore the AI toolkit</h1><div className="mt-10 grid gap-6 md:grid-cols-3">{tools.map(t=><div key={t.id} className="card p-6"><p className="badge">{t.category}</p><h3 className="mt-4 text-xl font-black">{t.name}</h3><p className="mt-2 text-slate-500">{t.description}</p><Link className="mt-5 inline-block font-bold text-teal-500" to="/login">Try tool →</Link></div>)}</div></main>}
export function FAQ(){return <Page title="Frequently Asked Questions" items={content.FAQ}/>}
export function Contact(){return <main className="mx-auto max-w-4xl px-5 py-20"><span className="badge">Contact</span><h1 className="mt-4 text-5xl font-black">Send feedback or request a feature</h1><form className="card mt-10 grid gap-4 p-6"><input className="input" placeholder="Name"/><input className="input" placeholder="Email"/><select className="input"><option>Feature Request</option><option>Bug Report</option><option>Business Inquiry</option></select><textarea className="input min-h-40" placeholder="Message"/><button type="button" className="btn-primary">Submit Message</button></form></main>}
function Page({title,items}:{title:string;items:string[]}){return <main className="mx-auto max-w-6xl px-5 py-20"><span className="badge">PromptPilot AI</span><h1 className="mt-4 text-5xl font-black">{title}</h1><div className="mt-10 grid gap-6 md:grid-cols-3">{items.map(i=><div className="card p-6" key={i}><h3 className="text-xl font-black">{i}</h3><p className="mt-2 text-slate-500">Professional section included for complete SaaS presentation.</p></div>)}</div></main>}
