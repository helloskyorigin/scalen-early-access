"use strict";
const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
module.exports=async function handler(req,res){
  res.setHeader("Cache-Control","no-store");
  if(req.method!=="POST"){res.setHeader("Allow","POST");return res.status(405).json({ok:false,message:"Method not allowed."});}
  const raw=req.body;
  let body;
  try{body=typeof raw==="string"?JSON.parse(raw):raw;}catch{return res.status(400).json({ok:false,message:"Invalid request."});}
  if(typeof body?.website==="string"&&body.website.trim())return res.status(400).json({ok:false,message:"Unable to accept this request."});
  const email=typeof body?.email==="string"?body.email.trim().toLowerCase():"";
  if(email.length>254||!emailPattern.test(email)||/^[=+\-@]/.test(email))return res.status(400).json({ok:false,message:"Please enter a valid email address."});
  const endpoint=process.env.WAITLIST_SCRIPT_URL,secret=process.env.WAITLIST_SECRET;
  if(!endpoint||!secret)return res.status(503).json({ok:false,message:"Early access registration is not connected yet. Please check back soon."});
  try{
    const url=new URL(endpoint);
    if(url.protocol!=="https:"||url.hostname!=="script.google.com"||!url.pathname.endsWith("/exec"))throw new Error("Invalid endpoint");
    const upstream=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,secret}),redirect:"follow",signal:AbortSignal.timeout(12000)});
    if(!upstream.ok)throw new Error("Upstream unavailable");
    const data=await upstream.json();
    if(data.ok!==true)throw new Error("Save failed");
    return res.status(200).json({ok:true,duplicate:data.duplicate===true});
  }catch(err){console.error("Waitlist request failed:",err.name);return res.status(502).json({ok:false,message:"Could not save your registration. Please try again."});}
};