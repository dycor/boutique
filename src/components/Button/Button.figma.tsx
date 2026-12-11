import figma from "@figma/code-connect";
import { Button } from "./Button";

// Remplacer l'URL par le lien du composant Button dans la bibliothèque Figma « Boutique DS ».
figma.connect(Button, "https://www.figma.com/design/REMPLACER/Boutique-DS?node-id=REMPLACER", {
  props: {
    label: figma.string("Label"),
    variant: figma.enum("Variant", {
      Primary: "primary",
      Secondary: "secondary",
      Ghost: "ghost",
      Danger: "danger",
    }),
    size: figma.enum("Size", { Medium: "md", Small: "sm" }),
    disabled: figma.enum("State", { Disabled: true }),
  },
  example: ({ label, variant, size, disabled }) => (
    <Button variant={variant} size={size} disabled={disabled}>
      {label}
    </Button>
  ),
});
