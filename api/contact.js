export default async function handler(req,res){
 res.setHeader('Content-Type','application/json');
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed.'});
 let data=req.body;try{if(typeof data==='string')data=JSON.parse(data)}catch{return res.status(400).json({error:'Invalid request.'})}
 const {name,email,message}=data||{};
 if(typeof name!=='string'||!name.trim()||typeof email!=='string'||!/^\S+@\S+\.\S+$/.test(email)||typeof message!=='string'||!message.trim()||message.length>5000)return res.status(400).json({error:'Please provide a valid name, email and message (max 5000 characters).'});
 if(!process.env.CONTACT_WEBHOOK_URL)return res.status(200).json({message:'Demo request received. No email was sent.'});
 try{const response=await fetch(process.env.CONTACT_WEBHOOK_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,email,message})});if(!response.ok)throw new Error('Webhook failed');return res.status(200).json({message:'Thanks! Your message has been sent.'});}catch{return res.status(502).json({error:'Could not deliver your message. Please try again.'});}
}
