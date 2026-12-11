import figma from "@figma/code-connect";
import { Modal } from "./Modal";

// Remplacer l'URL par le lien du composant Modal dans la bibliothèque Figma « Boutique DS ».
figma.connect(Modal, "https://www.figma.com/design/REMPLACER/Boutique-DS?node-id=REMPLACER", {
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
});
