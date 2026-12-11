import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./Button";

describe("Button", () => {
  it("appelle onClick au clic", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Commander</Button>);

    await userEvent.click(screen.getByRole("button", { name: "Commander" }));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("est désactivé pendant le chargement", () => {
    render(<Button loading>Commander</Button>);

    expect(screen.getByRole("button")).toBeDisabled();
    expect(screen.getByRole("button")).toHaveAttribute("aria-busy", "true");
  });

  it("est de type button par défaut, pour ne pas soumettre un formulaire", () => {
    render(<Button>OK</Button>);

    expect(screen.getByRole("button")).toHaveAttribute("type", "button");
  });
});
