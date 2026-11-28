import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lumen · Plataforma de estudos" },
      { name: "description", content: "Estude matérias, faça simulados e tire dúvidas com o Professor IA." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/lumen.html"
      title="Lumen · Plataforma de estudos"
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", border: 0, background: "#09090b" }}
    />
  );
}
