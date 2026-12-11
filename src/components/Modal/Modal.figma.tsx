import figma from "@figma/code-connect";
import { Modal } from "./Modal";

// Composant Modal de la bibliothèque Figma « Boutique DS ».
figma.connect(
  Modal,
  "https://www.figma.com/design/2ROLa49gibYf8MJXlzEcxG/Boutique-DS?node-id=4-27",
  {
    props: {
      title: figma.string("Title"),
      children: figma.children("Content"),
      footer: figma.children("Actions"),
    },
    example: ({ title, children, footer }) => (
      <Modal open title={title} onClose={() => {}} footer={footer}>
        {children}
      </Modal>
    ),
  },
);
