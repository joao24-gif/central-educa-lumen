import { createFileRoute } from "@tanstack/react-router";
import { generateResponse, GatewayError } from "@lovable.dev/ai-gateway";
import { z } from "zod";

const Body = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(20000) }))
    .min(1)
    .max(60),
  education: z.string().min(1).max(80).optional(),
});

const SYSTEM =
  "Você é a Lumen AI, a assistente geral do Educa Lumen. Responda qualquer pergunta de qualquer assunto (estudos, tecnologia, programação, ciências, matemática, história, jogos, curiosidades, escrita, traduções, criatividade, cotidiano). Responda no idioma do usuário (português por padrão). Use Markdown: títulos curtos, listas e blocos de código quando ajudar. Seja clara, correta e útil, e mantenha o contexto da conversa.";

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = Body.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return Response.json({ code: "bad_request" }, { status: 400 });
        try {
          const r = await generateResponse({
            model: "openai/gpt-6-astra",
            instructions:
              SYSTEM +
              (parsed.data.education
                ? `\nQuando a pergunta for escolar, adapte a explicação à etapa informada: ${parsed.data.education}. Não limite as demais conversas a esse contexto.`
                : ""),
            input: parsed.data.messages.map((m) => ({ role: m.role, content: m.content })),
          });
          let text = "";
          for (const item of r.output) {
            if (item.type === "message") {
              for (const c of item.content) if (c.type === "output_text") text += c.text;
            }
          }
          return Response.json({ text });
        } catch (e) {
          console.error("chat error", e);
          const s = e instanceof GatewayError ? e.httpStatus : undefined;
          const code = s === 429 ? "rate_limited" : s === 402 ? "credits" : "unavailable";
          return Response.json({ code }, { status: s === 429 ? 429 : s === 402 ? 402 : 503 });
        }
      },
    },
  },
});
