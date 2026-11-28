import { createFileRoute } from "@tanstack/react-router";
import { generateResponse, GatewayError } from "@lovable.dev/ai-gateway";
import { z } from "zod";

const Body = z.object({ prompt: z.string().min(1).max(8000), json: z.boolean().optional() });

export const Route = createFileRoute("/api/ai")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = Body.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return Response.json({ code: "bad_request" }, { status: 400 });
        const { prompt, json } = parsed.data;
        try {
          const r = await generateResponse({
            model: "openai/gpt-6-astra",
            input: [
              {
                role: "user",
                content: json ? prompt + "\n\nResponda apenas com JSON válido." : prompt,
              },
            ],
          });
          let text = "";
          for (const item of r.output) {
            if (item.type === "message") {
              for (const c of item.content) if (c.type === "output_text") text += c.text;
            }
          }
          return Response.json({ text });
        } catch (e) {
          console.error("ai error", e);
          const code = e instanceof GatewayError && e.httpStatus === 429 ? "rate_limited" : "failed";
          return Response.json({ code }, { status: e instanceof GatewayError && e.httpStatus === 429 ? 429 : 500 });
        }
      },
    },
  },
});
