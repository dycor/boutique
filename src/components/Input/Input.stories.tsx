import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./Input";

const meta = {
  title: "Design system/Input",
  component: Input,
  tags: ["autodocs"],
  args: { label: "E-mail", type: "email", placeholder: "prenom.nom@example.com" },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithError: Story = { args: { error: "Adresse e-mail invalide" } };
export const Disabled: Story = { args: { disabled: true } };
