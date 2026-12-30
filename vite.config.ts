import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import type {IncomingMessage,ServerResponse} from 'node:http';
const mock=()=>({name:'local-contact-demo',configureServer(server:any){server.middlewares.use('/api/contact',(req:IncomingMessage,res:ServerResponse,next:()=>void)=>{if(req.method!=='POST')return next();let body='';req.on('data',chunk=>body+=chunk);req.on('end',()=>{try{const data=JSON.parse(body);if(!data.name||!/^\S+@\S+\.\S+$/.test(data.email)||!data.message){res.statusCode=400;res.end(JSON.stringify({error:'Please complete all fields.'}));return}res.setHeader('Content-Type','application/json');res.end(JSON.stringify({message:'Demo request received. No email was sent.'}));}catch{res.statusCode=400;res.end(JSON.stringify({error:'Invalid request.'}));}});});}});
export default defineConfig({plugins:[react(),tailwindcss(),mock()]});
