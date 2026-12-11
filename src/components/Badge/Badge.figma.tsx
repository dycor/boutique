import figma from "@figma/code-connect";
import { Badge } from "./Badge";

// Remplacer l'URL par le lien du composant Badge dans la bibliothèque Figma « Boutique DS ».
figma.connect(Badge, "https://www.figma.com/design/REMPLACER/Boutique-DS?node-id=REMPLACER", {
  props: {
    label: figma.string("Label"),
    tone: figma.enum("Tone", {
      Neutral: "neutral",
      Info: "info",
      Success: "success",
      Warning: "warning",
    }),
  },
  example: ({ label, tone }) => <Badge tone={tone}>{label}</Badge>,
});
