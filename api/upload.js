import {handleUpload} from '@vercel/blob/client';
export default async(req,res)=>{try{res.json(await handleUpload({body:req.body,request:req,
onBeforeGenerateToken:async p=>{if(!/^media\/[0-9a-f-]{36}\/[\w.-]+$/.test(p))throw new Error('Bad file path');return{allowedContentTypes:['image/*','video/*'],maximumSizeInBytes:500*1024*1024,addRandomSuffix:true}},
onUploadCompleted:async()=>{}}))}catch(e){res.status(400).json({error:e.message})}};
