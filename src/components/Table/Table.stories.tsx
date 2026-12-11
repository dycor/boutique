import type { Meta, StoryObj } from "@storybook/react-vite";
import { Table } from "./Table";

interface Row {
  id: string;
  name: string;
  price: string;
}

const rows: Row[] = [
  { id: "1", name: "Carnet pointillé A5", price: "14,90 €" },
  { id: "2", name: "Mug « Beffroi »", price: "12,90 €" },
];

const meta = {
  title: "Design system/Table",
  component: Table<Row>,
  tags: ["autodocs"],
  args: {
    caption: "Produits",
    rows,
    getRowKey: (row: Row) => row.id,
    columns: [
      { key: "name", header: "Produit", render: (row: Row) => row.name },
      { key: "price", header: "Prix", render: (row: Row) => row.price, align: "end" },
    ],
  },
} satisfies Meta<typeof Table<Row>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { rows: [] } };
