import { createFileRoute } from "@tanstack/react-router";
import { handleBankLink } from "@/lib/services/bank-link.server";
import { bankInput } from "@/lib/services/inputs";
import { serveAppRequest } from "@/lib/services/request.server";
export const Route=createFileRoute("/api/bank-link")({server:{handlers:{POST:({request})=>serveAppRequest(request,bankInput,handleBankLink,false)}}});
