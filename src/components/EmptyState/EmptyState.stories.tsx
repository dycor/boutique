import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button";
import { EmptyState } from "./EmptyState";

const meta = {
  title: "Design system/EmptyState",
  component: EmptyState,
  tags: ["autodocs"],
  args: { title: "Votre panier est vide" },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithDescription: Story = {
  args: { description: "Parcourez le catalogue pour ajouter des articles." },
};
export const WithAction: Story = {
  args: {
    title: "Catalogue indisponible",
    description: "Le serveur ne répond pas.",
    action: <Button variant="secondary">Réessayer</Button>,
  },
};
