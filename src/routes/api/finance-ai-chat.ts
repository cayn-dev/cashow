import { createFileRoute } from "@tanstack/react-router";
import { handleFinanceChat } from "@/lib/services/finance-ai-chat.server";
import { chatInput } from "@/lib/services/inputs";
import { serveAppRequest } from "@/lib/services/request.server";
export const Route=createFileRoute("/api/finance-ai-chat")({server:{handlers:{POST:({request})=>serveAppRequest(request,chatInput,handleFinanceChat,true)}}});
