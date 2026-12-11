import figma from "@figma/code-connect";
import { Card } from "./Card";

// Composant Card de la bibliothèque Figma « Boutique DS ».
figma.connect(
  Card,
  "https://www.figma.com/design/2ROLa49gibYf8MJXlzEcxG/Boutique-DS?node-id=4-16",
  {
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
  },
);
