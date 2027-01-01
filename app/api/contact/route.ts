import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
export const runtime = "nodejs";
export async function POST(req: NextRequest) {
 try {
  const body = await req.json();
  const name=String(body.name||"").trim(), email=String(body.email||"").trim(), phone=String(body.phone||"").trim(), service=String(body.service||"").trim(), message=String(body.message||"").trim();
  if(name.length<2||name.length>80||!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)||phone.length<8||phone.length>20||!service||message.length<10||message.length>2000) return NextResponse.json({error:"Please check the form fields and try again."},{status:400});
  const {SMTP_HOST,SMTP_PORT,SMTP_SECURE,SMTP_USER,SMTP_PASS,CONTACT_TO,CONTACT_FROM}=process.env;
  if(!SMTP_HOST||!SMTP_USER||!SMTP_PASS||!CONTACT_TO||!CONTACT_FROM) return NextResponse.json({error:"The enquiry service is not configured yet. Please email info@microbits.in or call +91-9824943242."},{status:503});
  const transporter=nodemailer.createTransport({host:SMTP_HOST,port:Number(SMTP_PORT||587),secure:SMTP_SECURE==="true",auth:{user:SMTP_USER,pass:SMTP_PASS}});
  await transporter.sendMail({from:CONTACT_FROM,to:CONTACT_TO,replyTo:email,subject:`Website enquiry: ${service}`,text:`Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\n\nMessage:\n${message}`});
  return NextResponse.json({ok:true});
 } catch { return NextResponse.json({error:"Unable to send your enquiry right now. Please try again or contact us by email."},{status:500}); }
}
