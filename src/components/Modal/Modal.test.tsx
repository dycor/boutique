import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Modal } from "./Modal";

describe("Modal", () => {
  it("n'affiche rien quand elle est fermée", () => {
    render(
      <Modal open={false} title="Titre" onClose={() => {}}>
        Contenu
      </Modal>,
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("est nommée par son titre et se ferme avec Échap", async () => {
    const onClose = vi.fn();
    render(
      <Modal open title="Confirmer" onClose={onClose}>
        Contenu
      </Modal>,
    );

    expect(screen.getByRole("dialog", { name: "Confirmer" })).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalled();
  });
});
