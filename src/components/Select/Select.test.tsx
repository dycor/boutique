import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Select } from "./Select";

const options = [
  { value: "a", label: "Option A" },
  { value: "b", label: "Option B" },
];

describe("Select", () => {
  it("est accessible par son libellé et renvoie la valeur choisie", async () => {
    const onChange = vi.fn();
    render(<Select label="Choix" options={options} value="a" onChange={onChange} />);

    await userEvent.selectOptions(screen.getByLabelText("Choix"), "b");

    expect(onChange).toHaveBeenCalledWith("b");
  });
});
