import {NextResponse} from "next/server";
import {makeToken,passwordIsValid} from "@/lib/auth";
export async function POST(req:Request){const f=await req.formData();if(!passwordIsValid(String(f.get("password")||"")))return NextResponse.json({error:"Unauthorized"},{status:401});const r=NextResponse.json({ok:true});r.cookies.set("hopgo_admin",await makeToken(),{httpOnly:true,secure:true,sameSite:"strict",path:"/",maxAge:60*60*12});return r}
