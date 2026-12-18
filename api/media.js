import {Readable} from 'node:stream';
import {get} from '@vercel/blob';
import {who,canSee,rd,UUID} from './_lib.js';
export default async(req,res)=>{const{p,t}=req.query;if(!/^media\/[\w./-]+$/.test(p||'')||p.includes('..')||!UUID.test(t||''))return res.status(400).end();
const r=await rd('m/'+t+'.json');if(!r||!r.media.some(m=>m.p===p))return res.status(404).end();
const role=who(req),pub=r.kind==='public'&&r.status==='approved';if(!pub&&!(role&&canSee(role,r.kind)))return res.status(403).end();
const f=await get(p,{access:'private'});if(!f||f.statusCode!==200)return res.status(404).end();
res.setHeader('Content-Type',f.blob.contentType);res.setHeader('Cache-Control',pub?'public, max-age=3600':'private, max-age=600');Readable.fromWeb(f.stream).pipe(res)};
