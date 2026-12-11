import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge";

const meta = {
  title: "Design system/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: { children: "Payée" },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = { args: { tone: "neutral", children: "Livrée" } };
export const Info: Story = { args: { tone: "info", children: "Payée" } };
export const Success: Story = { args: { tone: "success", children: "Expédiée" } };
export const Warning: Story = { args: { tone: "warning", children: "En attente" } };
export const Danger: Story = { args: { tone: "danger", children: "Annulée" } };
