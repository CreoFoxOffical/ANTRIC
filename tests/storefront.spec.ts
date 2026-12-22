import { expect, test } from "@playwright/test";

test("homepage photography is distinctive across sections and slides", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const imagePaths = () =>
    page.locator("main img").evaluateAll((images) =>
      images.map((image) => {
        const url = new URL((image as HTMLImageElement).src);
        return url.searchParams.get("url") ?? url.pathname;
      }),
    );
  const heroPath = () =>
    page.locator(".hero-image img").evaluate((image) => {
      const url = new URL((image as HTMLImageElement).src);
      return url.searchParams.get("url") ?? url.pathname;
    });
  const allPhotos = await imagePaths();
  expect(new Set(allPhotos).size).toBe(allPhotos.length);
  for (let index = 0; index < 2; index++) {
    await page.getByRole("button", { name: "Next collection" }).click();
    const image = await heroPath();
    expect(allPhotos).not.toContain(image);
    allPhotos.push(image);
  }
  await page.goto("/products/essential-oversized-tee");
  await expect(
    page.getByRole("heading", { name: "The Essential Oversized Tee" }),
  ).toBeVisible();
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Recently viewed." }),
  ).toBeVisible();
  const withRecent = await imagePaths();
  expect(new Set(withRecent).size).toBe(withRecent.length);
});

test("product gallery and color variant select the correct item", async ({
  page,
}) => {
  await page.goto("/products/wide-leg-black-jeans");
  await page.getByRole("button", { name: "View product photo 2" }).click();
  await expect(page.locator(".detail-image img")).toHaveAttribute(
    "alt",
    "Studio Wide Leg Jeans in Black, view 2",
  );
  await page
    .getByRole("button", { name: "Enlarge product photograph" })
    .click();
  await expect(
    page.getByRole("dialog", { name: "Product photograph" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("link", { name: "View Indigo color" }).click();
  await expect(page).toHaveURL(/studio-indigo-jeans/);
  await expect(
    page.getByRole("button", { name: "View product photo 1" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "28", exact: true }).click();
  await page.getByRole("button", { name: "Add to bag" }).click();
  await page.getByRole("link", { name: "View your bag" }).click();
  await expect(page.getByText("Indigo · Size 28")).toBeVisible();
});

test("store manager edits product and homepage campaign previews", async ({
  page,
}) => {
  await page.goto("/admin");
  await page.getByRole("button", { name: "Products", exact: true }).click();
  await page
    .getByRole("button", {
      name: "Edit The Essential Oversized Tee",
      exact: true,
    })
    .click();
  const editor = page.getByRole("dialog", {
    name: "Edit The Essential Oversized Tee",
  });
  await editor.getByLabel("Product name").fill("Essential Tee Preview");
  await editor.getByLabel("Sale price").fill("899");
  await editor.getByRole("button", { name: "Save product" }).click();
  await expect(
    page.getByText("Essential Tee Preview", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Campaigns", exact: true }).click();
  await page
    .getByRole("button", { name: "Edit campaign The new everyday edit" })
    .click();
  const campaignEditor = page.getByRole("dialog", { name: "Edit campaign" });
  await campaignEditor.getByLabel("Headline").fill("EVERYDAY\nSTYLE.");
  await campaignEditor.getByRole("button", { name: "Save campaign" }).click();
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "EVERYDAY STYLE." }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Returns & exchanges", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Returns & exchanges." }),
  ).toBeVisible();
});

test("guest search, wishlist, variant selection and persistent cart", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("heading", { name: "STYLE IN MOTION." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Search products" }).click();
  await page
    .getByRole("textbox", { name: "Search catalog" })
    .fill("black jeans");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Results for “black jeans”." }),
  ).toBeVisible();
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page
    .getByRole("button", { name: "Save Studio Wide Leg Jeans to wishlist" })
    .click();
  await page.getByRole("link", { name: "Wishlist, 1 item" }).click();
  await expect(
    page.getByRole("link", { name: "Studio Wide Leg Jeans", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Studio Wide Leg Jeans", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "34", exact: true }),
  ).toBeDisabled();
  await page.getByRole("button", { name: "Add to bag" }).click();
  await expect(page.getByRole("main").getByRole("alert")).toHaveText(
    "Please choose your size.",
  );
  await page.getByRole("button", { name: "28", exact: true }).click();
  await page.getByRole("button", { name: "Add to bag" }).click();
  await page.getByRole("link", { name: "View your bag" }).click();
  await expect(page.getByText("Black · Size 28")).toBeVisible();
  await page
    .getByRole("button", { name: "Increase quantity of Studio Wide Leg Jeans" })
    .click();
  await expect(page.locator(".summary-total strong")).toHaveText("₹3,398");
  await page.reload();
  await expect(page.locator(".summary-total strong")).toHaveText("₹3,398");
  await page.getByRole("link", { name: "Continue to checkout" }).click();
  await expect(page.getByRole("heading", { name: "Checkout." })).toBeVisible();
});

test("campaign navigation, catalog filters, and responsive width", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "Next collection" }).click();
  await expect(
    page.getByRole("heading", { name: "GO YOUR OWN WAY." }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Shop denim", exact: true })
    .last()
    .click();
  await expect(page.locator(".product-card")).toHaveCount(4);
  if (await page.getByRole("button", { name: "Filters" }).isVisible())
    await page.getByRole("button", { name: "Filters" }).click();
  await page.getByLabel("Black", { exact: true }).check();
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.getByLabel("White", { exact: true }).check();
  await page.getByLabel("Black", { exact: true }).uncheck();
  await expect(
    page.getByRole("heading", { name: "No pieces found." }),
  ).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    )
    .toBe(true);
});

test("collection discovery, shareable filters and quick add", async ({
  page,
}) => {
  await page.goto("/collections", { waitUntil: "domcontentloaded" });
  await page.getByRole("link", { name: /Denim days/ }).click();
  await expect(
    page.getByRole("heading", { name: "Denim days." }),
  ).toBeVisible();
  await expect(page.locator(".product-card")).toHaveCount(4);
  if (await page.getByRole("button", { name: "Filters" }).isVisible())
    await page.getByRole("button", { name: "Filters" }).click();
  await page.getByLabel("Blue", { exact: true }).check();
  await expect(page.locator(".product-card")).toHaveCount(1);
  await expect(page).toHaveURL(/color=Blue/);
  await page.reload();
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page
    .getByRole("button", { name: "Quick add Relaxed Blue Denim" })
    .click();
  const dialog = page.getByRole("dialog", {
    name: "Quick add Relaxed Blue Denim",
  });
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole("button", { name: "36", exact: true }),
  ).toBeDisabled();
  await dialog.getByRole("button", { name: "32", exact: true }).click();
  await dialog.getByRole("button", { name: "Add to bag" }).click();
  await expect(
    dialog.getByRole("button", { name: "Added to bag" }),
  ).toBeVisible();
  await dialog.getByRole("link", { name: "View bag" }).click();
  await expect(page.getByText("Blue · Size 32")).toBeVisible();
  await page.goto("/shop?q=blue+jeans+under+1500", {
    waitUntil: "domcontentloaded",
  });
  await expect(page.locator(".product-card")).toHaveCount(1);
  await expect(
    page.getByRole("link", { name: "Relaxed Blue Denim", exact: true }),
  ).toBeVisible();
});

test("account offers email and mobile sign-in", async ({ page }) => {
  await page.goto("/account?next=/checkout", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("button", { name: "Email", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByLabel("Email address")).toBeVisible();
  await page
    .getByRole("button", { name: "Mobile number", exact: true })
    .click();
  await expect(
    page.getByLabel("Mobile number", { exact: false }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Send OTP", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Sign in to continue with your shopping bag."),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "New to ANTRIC? Create an account" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Join ANTRIC." }),
  ).toBeVisible();
  await expect(page.getByLabel("Email address")).toBeVisible();
  await expect(page.getByLabel("Full name")).toBeVisible();
  await page
    .getByRole("button", { name: "Already have an account? Sign in" })
    .click();
  await page
    .getByRole("button", { name: "Mobile number", exact: true })
    .click();
  await page.getByRole("button", { name: "Send OTP", exact: true }).click();
  await page.getByLabel("Verification code").fill("123456");
  await page.getByRole("button", { name: "Verify and sign in" }).click();
  await expect(page.getByRole("heading", { name: "Checkout." })).toBeVisible();
  await page.goto("/account", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("heading", { name: "Hello, Aarav." }),
  ).toBeVisible();
});

test("showroom checkout and linked admin fulfillment workflow", async ({
  page,
}) => {
  await page.goto("/products/wide-leg-black-jeans", {
    waitUntil: "domcontentloaded",
  });
  await page.getByRole("button", { name: "28", exact: true }).click();
  await page.getByRole("button", { name: "Buy now" }).click();
  await page.getByRole("button", { name: "Use demo account" }).click();
  await expect(
    page.getByRole("heading", { name: "Where should we deliver?" }),
  ).toBeVisible();
  await page.getByLabel("Promo code").fill("ANTRIC10");
  await page.getByRole("button", { name: "Apply", exact: true }).click();
  await expect(page.getByText(/ANTRIC10 applied/)).toBeVisible();
  await page.getByRole("button", { name: /Place demo order/ }).click();
  await expect(
    page.getByRole("heading", { name: "You're all set!" }),
  ).toBeVisible();
  const orderUrl = page.url();
  const orderId = orderUrl.split("/").pop()?.split("?")[0] ?? "";
  await page.goto("/admin", { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "Orders", exact: true }).click();
  await page
    .getByLabel(`Fulfillment status for ${orderId}`)
    .selectOption("Shipped");
  await page.goto(orderUrl, { waitUntil: "domcontentloaded" });
  await expect(page.locator(".tracking-step.reached").last()).toContainText(
    "Shipped",
  );
  await page.goto("/account/orders/AN-24071", {
    waitUntil: "domcontentloaded",
  });
  await page
    .getByRole("button", { name: "Request return or exchange" })
    .click();
  await page.getByRole("button", { name: "Submit demo request" }).click();
  await expect(
    page.getByRole("heading", { name: "Return request" }),
  ).toBeVisible();
  await page.goto("/admin", { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: /Returns/ }).click();
  await page
    .getByRole("row")
    .filter({ hasText: "AN-24071" })
    .getByRole("button", { name: "Approve", exact: true })
    .click();
  await page.goto("/account/orders/AN-24071", {
    waitUntil: "domcontentloaded",
  });
  await expect(page.getByText("Approved", { exact: true })).toBeVisible();
});
