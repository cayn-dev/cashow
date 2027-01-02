import { supabase } from "@/integrations/supabase/client";
import { FunctionsHttpError, FunctionsFetchError } from "@supabase/supabase-js";
// Preserve the old invoke result contract, including HTTP error context.
export async function invokeAppService(name: "bank-link"|"delete-account"|"scan-receipt", options:{body:object}) {
 try {
 const {data:{session}}=await supabase.auth.getSession();
 const response=await fetch(`/api/${name}`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${session?.access_token ?? import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`},body:JSON.stringify(options.body)});
 if(!response.ok) return {data:null,error:new FunctionsHttpError(response)};
 return {data:await response.json(),error:null};
 } catch(error) { return {data:null,error:new FunctionsFetchError(error)}; }
}
