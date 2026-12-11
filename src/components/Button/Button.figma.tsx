import figma from "@figma/code-connect";
import { Button } from "./Button";

// Composant Button de la bibliothèque Figma « Boutique DS ».
figma.connect(
  Button,
  "https://www.figma.com/design/2ROLa49gibYf8MJXlzEcxG/Boutique-DS?node-id=2-50",
  {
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
  },
);
