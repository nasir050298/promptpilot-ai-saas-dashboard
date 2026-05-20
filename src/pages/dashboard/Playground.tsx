import { tools } from '../../data/mockData';
import ToolRunner from '../../components/tools/ToolRunner';
export default function Playground(){return <div><span className="badge">AI Playground</span><h2 className="mt-3 mb-8 text-4xl font-black">Flexible Prompt Playground</h2><ToolRunner tool={{...tools[0], name:'AI Playground', description:'Use any prompt with model, tone, creativity and length controls.'}}/></div>}
