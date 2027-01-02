import { streamResponse, GatewayError } from "@lovable.dev/ai-gateway";
import { receiptInput, receiptOutput } from "./inputs";
const CATEGORIES = [
  "food", "groceries", "restaurant", "transport", "fuel", "shopping",
  "online_shopping", "bills", "utilities", "rent", "entertainment",
  "subscriptions", "health", "pharmacy", "travel", "education",
  "gifts", "insurance", "other",
] as const;


export async function handleScanReceipt(req: Request) {
 try {
 const {image}=receiptInput.parse(await req.json());
    const today = new Date().toISOString().slice(0, 10);

    const prompt =
      `You extract structured data from photos of receipts/invoices. Today is ${today}. ` +
      `amount = grand total paid (number, dot decimal). ` +
      `date = the purchase date PRINTED on the receipt (convert any format like DD/MM/YY to ISO YYYY-MM-DD, ` +
      `or YYYY-MM-DDTHH:mm when a time is printed); empty string only if no date is printed. ` +
      `items = up to 6 short names of the purchased products. ` +
      `Choose category by looking at WHAT was bought (e.g. food items at a supermarket = groceries, ` +
      `meals at a bar/restaurant = restaurant, petrol = fuel, medicines = pharmacy). ` +
      `description = a short natural label summarising the purchase in the receipt's language ` +
      `(e.g. "Spesa Esselunga", "Pizza e bibita", "Rifornimento"). ` +
      `merchant = shop name, location = street/city if printed, currency = ISO code. Use empty strings when unknown. ` +
      `paymentMethod = "card" only when the receipt explicitly shows POS, carta/card, bancomat, contactless, Visa, Mastercard or an electronic card payment; ` +
      `"cash" only when it explicitly shows contanti/cash/efectivo/espèces/Bargeld or cash tendered and change; ` +
      `"paypal" or "transfer" only if explicitly printed as the method of payment. ` +
      `Use "unknown" if the payment method is not visible or ambiguous. Do not infer payment method from a merchant, card logo, receipt type or purchase items.`;


 const result = await streamResponse({
        model: "openai/gpt-6-astra",
        stream: true,
        store: false,
        reasoning: { effort: "low" },
        input: [
          { role: "system", content: prompt },
          {
            role: "user",
            content: [
              { type: "input_text", text: "Extract the data from this receipt." },
              { type: "input_image", image_url: image },
            ],
          },
        ],
        text: {
          format: {
            type: "json_schema",
            name: "receipt",
            strict: true,
            schema: {
              type: "object",
              properties: {
                amount: { type: "number" },
                description: { type: "string" },
                category: { type: "string", enum: CATEGORIES },
                date: { type: "string" },
                merchant: { type: "string" },
                location: { type: "string" },
                currency: { type: "string" },
                items: { type: "array", items: { type: "string" } },
                paymentMethod: { type: "string", enum: ["card", "cash", "paypal", "transfer", "unknown"] },
              },
              required: ["amount", "description", "category", "date", "merchant", "location", "currency", "items", "paymentMethod"],
              additionalProperties: false,
            },
          },
        },
      });
 let out="", completed=false, refused=false;
 for await(const event of result) {
  if(event.type==="response.output_text.delta") out+=event.delta;
  if(event.type==="response.refusal.delta") refused=true;
  if(event.type==="response.completed") completed=true;
 }
 if(!completed || refused) return Response.json({error:"no_data"},{status:422});
 const parsed=receiptOutput.safeParse(JSON.parse(out));
 if(!parsed.success) return Response.json({error:"no_data"},{status:422});
 const receipt=Object.fromEntries(Object.entries(parsed.data).filter(([,v])=>v!==""));
 return Response.json({receipt});
 } catch(error) {
 const status=error instanceof GatewayError ? error.httpStatus ?? 500 : 500;
 return Response.json({error:status===429 ? "rate_limit" : status===402 || status===403 ? "payment_required" : "gateway_error"},{status:status===403 ? 402 : status});
 }
}
