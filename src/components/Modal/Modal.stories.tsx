import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button";
import { Modal } from "./Modal";

const meta = {
  title: "Design system/Modal",
  component: Modal,
  tags: ["autodocs"],
  args: {
    open: true,
    title: "Vider le panier ?",
    onClose: () => {},
    children: "Les articles seront retirés du panier.",
    footer: (
      <>
        <Button variant="secondary">Annuler</Button>
        <Button variant="danger">Vider</Button>
      </>
    ),
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithoutFooter: Story = { args: { footer: undefined } };
