import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Select } from "./Select";

const options = [
  { value: "", label: "Tous" },
  { value: "payee", label: "Payée" },
  { value: "expediee", label: "Expédiée" },
];

const meta = {
  title: "Design system/Select",
  component: Select,
  tags: ["autodocs"],
  args: { label: "Statut", options, value: "", onChange: () => {} },
  render: function Render(args) {
    const [value, setValue] = useState(args.value);
    return <Select {...args} value={value} onChange={setValue} />;
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const HiddenLabel: Story = { args: { hideLabel: true } };
export const Disabled: Story = { args: { disabled: true } };
