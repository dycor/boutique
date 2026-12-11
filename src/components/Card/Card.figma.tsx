import figma from "@figma/code-connect";
import { Card } from "./Card";

// Remplacer l'URL par le lien du composant Card dans la bibliothèque Figma « Boutique DS ».
figma.connect(Card, "https://www.figma.com/design/REMPLACER/Boutique-DS?node-id=REMPLACER", {
  props: {
    title: figma.string("Title"),
    children: figma.children("Content"),
    footer: figma.children("Footer"),
  },
  example: ({ title, children, footer }) => (
    <Card title={title} footer={footer}>
      {children}
    </Card>
  ),
});
