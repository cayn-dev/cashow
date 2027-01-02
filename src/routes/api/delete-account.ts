import { createFileRoute } from "@tanstack/react-router";
import { handleDeleteAccount } from "@/lib/services/delete-account.server";
import { deleteInput } from "@/lib/services/inputs";
import { serveAppRequest } from "@/lib/services/request.server";
export const Route=createFileRoute("/api/delete-account")({server:{handlers:{POST:({request})=>serveAppRequest(request,deleteInput,handleDeleteAccount,false)}}});
