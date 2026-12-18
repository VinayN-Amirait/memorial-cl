import {all} from './_lib.js';
export default async(req,res)=>{const l=(await all()).filter(r=>r.kind==='public'&&r.status==='approved').sort((a,b)=>b.at-a.at).map(({id,name,text,media,at})=>({id,name,text,media,at}));
res.setHeader('Cache-Control','s-maxage=30, stale-while-revalidate=60');res.json(l)};
