import { expect, test } from "@playwright/test";

const pages = [
  { name: "catalogue", path: "/" },
  { name: "panier-vide", path: "/panier" },
  { name: "commandes", path: "/admin/commandes" },
  { name: "commande-detail", path: "/admin/commandes/CMD-1039" },
];

for (const { name, path } of pages) {
  test(`page ${name}`, async ({ page }) => {
    await page.goto(path);
    await page
      .getByRole("heading", { level: 1 })
      .or(page.getByText("Votre panier est vide"))
      .waitFor();
    await expect(page).toHaveScreenshot(`${name}.png`, { fullPage: true });
  });
}
