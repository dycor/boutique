import type { Preview } from "@storybook/react-vite";
import "../src/tokens/tokens.css";
import "../src/styles/global.css";

const preview: Preview = {
  parameters: {
    layout: "padded",
    a11y: { test: "error" },
  },
};

export default preview;
