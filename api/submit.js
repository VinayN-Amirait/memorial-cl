import crypto from 'node:crypto';
import {KINDS,wr} from './_lib.js';
export default async(req,res)=>{if(req.method!=='POST')return res.status(405).end();const b=req.body||{};if(b.hp)return res.json({ok:1});
if(!KINDS[b.kind])return res.status(400).json({error:'Please choose who this is for.'});
const text=String(b.text||'').slice(0,10000),media=(Array.isArray(b.media)?b.media:[]).slice(0,12).filter(m=>m&&typeof m.p==='string'&&m.p.startsWith('media/')).map(m=>({p:m.p,type:String(m.type||'').slice(0,60)}));
if(!text.trim()&&!media.length)return res.status(400).json({error:'Please add a few words or a photo.'});
await wr({id:crypto.randomUUID(),kind:b.kind,name:String(b.name||'').slice(0,100),text,opens:String(b.opens||'').slice(0,120),media,at:Date.now(),status:'pending'});res.json({ok:1})};
