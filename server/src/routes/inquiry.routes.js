import { Router } from 'express';
const router=Router();
const digits='923037406710';
router.post('/',(req,res)=>{
 const {name,phone,service,area='',date='',message=''}=req.body||{};
 if(typeof name!=='string'||name.trim().length<2)return res.status(400).json({message:'Please enter your name.'});
 if(typeof phone!=='string'||phone.replace(/\D/g,'').length<7)return res.status(400).json({message:'Please enter a valid phone number.'});
 const text=[`Hello Gadgor Lighting & Decor, I would like to request a quote.`,`Name: ${name.trim()}`,`Phone: ${phone.trim()}`,`Service: ${String(service||'Not specified')}`,`Area: ${String(area||'Not provided')}`,`Preferred date: ${String(date||'Flexible')}`,`Details: ${String(message||'Please contact me.')}`].join('\n');
 const whatsappUrl=`https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
 return res.status(200).json({ok:true,whatsappUrl,message:'Enquiry validated. Continue in WhatsApp.'});
});
export default router;
