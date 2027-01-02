import { createClient } from "@supabase/supabase-js";
import { type ZodTypeAny } from "zod";
// Authenticate before private operations or inference. Guest inference accepts only
// the existing public app credential and never reads stored financial records.
export async function serveAppRequest(request: Request, schema: ZodTypeAny, handler:(request:Request)=>Promise<Response>, allowGuest=false) {
 const auth=request.headers.get("Authorization");
 if(!auth) return Response.json({error:"Unauthorized"},{status:401});
 const url=process.env["SUPABASE_URL"] ?? process.env["VITE_SUPABASE_URL"];
 const key=process.env["SUPABASE_ANON_KEY"] ?? process.env["SUPABASE_PUBLISHABLE_KEY"] ?? process.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
 if(!url || !key) return Response.json({error:"Service unavailable"},{status:503});
 if(!(allowGuest && auth===`Bearer ${key}`)) {
  const client=createClient(url,key,{global:{headers:{Authorization:auth}},auth:{persistSession:false,autoRefreshToken:false}});
  const {data,error}=await client.auth.getUser();
  if(error || !data.user) return Response.json({error:"Unauthorized"},{status:401});
 }
 const body=await request.clone().json().catch(()=>null);
 const result=schema.safeParse(body);
 if(!result.success) return Response.json({error:"Invalid request",fields:result.error.flatten()},{status:400});
 return handler(new Request(request.url,{method:"POST",headers:request.headers,body:JSON.stringify(result.data)}));
}
