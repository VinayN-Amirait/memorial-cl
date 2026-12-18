import {login,who,canSee,all,rd,wr,UUID} from './_lib.js';
import {del} from '@vercel/blob';
export default async(req,res)=>{const b=req.body||{};
if(req.method==='POST'&&b.action==='login'){const t=login(String(b.code||''));if(!t){await new Promise(r=>setTimeout(r,900));return res.status(401).json({error:'That code was not recognised.'})}return res.json({token:t})}
const role=who(req);if(!role)return res.status(401).json({error:'Please sign in.'});
if(req.method==='GET'){res.setHeader('Cache-Control','no-store');return res.json({role,items:(await all()).filter(r=>canSee(role,r.kind)).sort((a,c)=>c.at-a.at)})}
if(role!=='admin')return res.status(403).json({error:'Not allowed.'});
if(!UUID.test(b.id||''))return res.status(400).json({error:'Bad id.'});
const r=await rd('m/'+b.id+'.json');if(!r)return res.status(404).json({error:'Not found.'});
if(b.action==='delete'){await del(['m/'+r.id+'.json',...r.media.map(m=>m.p)]);return res.json({ok:1})}
if(r.kind==='public'&&(b.action==='approve'||b.action==='unpublish')){r.status=b.action==='approve'?'approved':'pending';await wr(r);return res.json({ok:1})}
res.status(400).json({error:'Unknown action.'})};
