import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Central Educa Lumen · Seu conhecimento começa aqui" },
      {
        name: "description",
        content:
          "Estude matérias, organize sua rotina, faça simulados e converse com a Lumen AI.",
      },
      { property: "og:title", content: "Central Educa Lumen" },
      {
        property: "og:description",
        content: "Seu conhecimento começa aqui. Estudos, organização e IA em uma só plataforma.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/lumen.html"
      title="Central Educa Lumen · Plataforma de estudos"
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", border: 0, background: "#09090b" }}
    />
  );
}
