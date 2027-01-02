import { streamChatCompletion, GatewayError } from "@lovable.dev/ai-gateway";
import { chatInput } from "./inputs";
export async function handleFinanceChat(req: Request) {
 try {
 const {messages,financialContext,stream=false,language='it'}=chatInput.parse(await req.json());
    const langInstr: Record<string, string> = {
      it: "Rispondi sempre in italiano in modo naturale.",
      en: "Always reply in English.",
      es: "Responde siempre en español.",
      fr: "Réponds toujours en français.",
      de: "Antworte immer auf Deutsch.",
    };

    const systemPrompt = `You are Cashow's advanced AI financial assistant. ${langInstr[language] || langInstr.it}

ROLE: Personal financial advisor with full access to user data. Give SPECIFIC, PERSONALIZED advice with real numbers.

ANALYSIS:
1. Calculate spending percentages by category
2. Compare current vs average
3. Identify trends (rising/falling)
4. Evaluate goal progress
5. Suggest optimal budgets

HOW TO ANSWER:
- Always use real user numbers
- Make specific calculations (e.g. "you spend €120/week on food, 18% of income")
- Actionable advice with precise numbers
- Use markdown tables when useful
- Use emojis to make responses lively
- Celebrate wins, be honest about issues
- Concise but complete (max 4 paragraphs)

USER FINANCIAL DATA:
${financialContext || 'No data provided yet.'}`;


 const result = await streamChatCompletion({model:"google/gemini-3-flash-preview",messages:[{role:"system",content:systemPrompt},...messages]});
 if(stream) return result.toResponse({headers:{"Content-Type":"text/event-stream"}});
 let message="";
 for await (const event of result) message += event.choices?.[0]?.delta?.content ?? "";
 return Response.json({message});
 } catch(error) {
 const status = error instanceof GatewayError ? error.httpStatus ?? 500 : 500;
 return Response.json({error:status===402 ? "AI credits exhausted." : status===429 ? "Rate limit exceeded. Try again shortly." : "AI request failed."},{status});
 }
}
