import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button";
import { Card } from "./Card";

const meta = {
  title: "Design system/Card",
  component: Card,
  tags: ["autodocs"],
  args: { title: "Mug « Beffroi »", children: "Grès émaillé, 350 ml." },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithFooter: Story = { args: { footer: <Button size="sm">Ajouter au panier</Button> } };
export const WithoutTitle: Story = { args: { title: undefined } };
