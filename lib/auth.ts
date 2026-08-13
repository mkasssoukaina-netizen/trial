const cfg=()=>process.env;
const bytes=(s:string)=>new TextEncoder().encode(s);
export async function makeToken(){const c=cfg();const secret=c.ADMIN_SESSION_SECRET||c.ADMIN_PASSWORD||"hop-go";const key=await crypto.subtle.importKey("raw",bytes(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);const sig=await crypto.subtle.sign("HMAC",key,bytes("hop-go-admin"));return Array.from(new Uint8Array(sig)).map(x=>x.toString(16).padStart(2,"0")).join("")}
export function passwordIsValid(value:string){const expected=cfg().ADMIN_PASSWORD;return Boolean(expected&&value===expected)}
