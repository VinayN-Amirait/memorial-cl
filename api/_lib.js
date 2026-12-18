import crypto from 'node:crypto';
import {get,put,list} from '@vercel/blob';
const E=process.env;
const ROLES={admin:E.ADMIN_CODE,wife:E.WIFE_CODE,c0:E.CHILD1_CODE,c1:E.CHILD2_CODE};
export const KINDS={public:1,family:1,wife:1,c0:1,c1:1};
export const UUID=/^[0-9a-f-]{36}$/;
const eq=(a,b)=>{a=Buffer.from(String(a));b=Buffer.from(String(b));return a.length===b.length&&crypto.timingSafeEqual(a,b)};
const sig=s=>crypto.createHmac('sha256',E.SESSION_SECRET||E.ADMIN_CODE||'x').update(s).digest('base64url');
export function login(code){for(const[r,c]of Object.entries(ROLES))if(c&&eq(code,c)){const b=Buffer.from(JSON.stringify({r,exp:Date.now()+12*36e5})).toString('base64url');return b+'.'+sig(b)}return null}
export function who(req){const t=(req.headers.authorization||'').slice(7)||req.query?.k||'';const[b,s]=t.split('.');if(!b||!s||!eq(s,sig(b)))return null;try{const o=JSON.parse(Buffer.from(b,'base64url'));return o.exp>Date.now()?o.r:null}catch{return null}}
export const canSee=(role,kind)=>role==='admin'||role===kind;
export const rd=async p=>{const r=await get(p,{access:'private',useCache:false});return r&&r.statusCode===200?JSON.parse(await new Response(r.stream).text()):null};
export const wr=r=>put('m/'+r.id+'.json',JSON.stringify(r),{access:'private',allowOverwrite:true,addRandomSuffix:false,contentType:'application/json'});
export async function all(){const out=[];let cursor;do{const l=await list({prefix:'m/',cursor,limit:1000});out.push(...l.blobs);cursor=l.hasMore?l.cursor:undefined}while(cursor);return(await Promise.all(out.map(b=>rd(b.pathname)))).filter(Boolean)}
