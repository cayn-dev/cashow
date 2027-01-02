import { createFileRoute } from "@tanstack/react-router";
import { handleScanReceipt } from "@/lib/services/scan-receipt.server";
import { receiptInput } from "@/lib/services/inputs";
import { serveAppRequest } from "@/lib/services/request.server";
export const Route=createFileRoute("/api/scan-receipt")({server:{handlers:{POST:({request})=>serveAppRequest(request,receiptInput,handleScanReceipt,true)}}});
