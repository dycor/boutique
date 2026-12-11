import figma from "@figma/code-connect";
import { Badge } from "./Badge";

// Composant Badge de la bibliothèque Figma « Boutique DS ».
figma.connect(
  Badge,
  "https://www.figma.com/design/2ROLa49gibYf8MJXlzEcxG/Boutique-DS?node-id=2-61",
  {
    props: {
      label: figma.string("Label"),
      tone: figma.enum("Tone", {
        Neutral: "neutral",
        Info: "info",
        Success: "success",
        Warning: "warning",
        Danger: "danger",
      }),
    },
    example: ({ label, tone }) => <Badge tone={tone}>{label}</Badge>,
  },
);
