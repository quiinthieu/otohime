import assert from "node:assert/strict";
import type { Page } from "playwright-core";
import sharp from "sharp";

function luminance([r, g, b]: number[]) {
  const linear = (n: number) =>
    n <= 10.31475 ? n / 3294.6 : ((n / 255 + 0.055) / 1.055) ** 2.4;
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
}

// Keep layout, washes, grain and translucent surfaces intact. Sample the
// actual background under each line of text with just the glyphs hidden.
export async function checkContrast(page: Page) {
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.getByRole("button", { name: "Global search" }).press("Tab");
  const theme = page.getByLabel("Theme");
  assert.ok(await theme.evaluate((el) => el.matches(":focus-visible")));
  const probes = await page.evaluate(async () => {
    await document.fonts.ready;
    const probes: {
      x: number;
      y: number;
      kind: "normal" | "large" | "ui";
      color: string;
      label: string;
    }[] = [];
    // A native select paints its current option outside the text ranges.
    const select = document.querySelector("select:focus-visible")!;
    const box = select.getBoundingClientRect();
    const selectStyle = getComputedStyle(select);
    if (
      selectStyle.outlineStyle === "none" ||
      !parseFloat(selectStyle.outlineWidth)
    )
      throw new Error("Missing keyboard focus outline on the theme selector");
    probes.push(
      {
        x: box.left + box.width / 2,
        y: box.top + box.height / 2,
        kind: "normal",
        color: selectStyle.color,
        label: "Theme",
      },
      {
        x: box.left + box.width / 2,
        y: box.top - parseFloat(selectStyle.outlineOffset) - 1,
        kind: "ui",
        color: selectStyle.outlineColor,
        label: "Theme focus ring",
      },
    );
    const range = document.createRange();
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
    );
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const el = node.parentElement;
      if (
        !el ||
        !node.textContent?.trim() ||
        el.closest("script,style,option,svg,.sr-only,[hidden]") ||
        (el.closest("details:not([open])") && !el.closest("summary"))
      )
        continue;
      const style = getComputedStyle(el);
      const clip = el
        .closest(".scroll,.stations,.seg,.pills")
        ?.getBoundingClientRect();
      range.selectNodeContents(node);
      for (const rect of range.getClientRects()) {
        if (
          !rect.width ||
          !rect.height ||
          rect.left < 0 ||
          rect.right > innerWidth ||
          (clip && (rect.bottom > clip.bottom || rect.right > clip.right))
        )
          continue;
        const large =
          parseFloat(style.fontSize) >=
          (Number(style.fontWeight) >= 700 ? 18.67 : 24);
        for (const fraction of [0.15, 0.5, 0.85])
          probes.push({
            x: rect.x + rect.width * fraction,
            y: rect.y + rect.height / 2,
            kind: large ? "large" : "normal",
            color: style.color,
            label: node.textContent.slice(0, 40),
          });
      }
    }
    // Native form values are painted outside the DOM text ranges.
    for (const el of document.querySelectorAll(
      ".rating-editor select, .rating-editor textarea, .counter input",
    )) {
      const rect = el.getBoundingClientRect();
      probes.push({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        kind: "normal",
        color: getComputedStyle(el).color,
        label: el.id || el.getAttribute("aria-label") || el.tagName,
      });
    }
    for (const el of document.querySelectorAll(
      "input,button,.rating-editor select,.rating-editor textarea,.status-chip,.track,.nav-item[aria-current]",
    )) {
      const style = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      const fill = el.querySelector(".fill");
      const active = el.hasAttribute("aria-current");
      // A closed group keeps layout boxes for controls it does not paint.
      if (
        !rect.width ||
        (!active && !fill && !parseFloat(style.borderWidth)) ||
        (el.closest("details:not([open])") && !el.closest("summary"))
      )
        continue;
      probes.push({
        x: rect.left + rect.width / 2,
        y: rect.top - 2,
        kind: "ui",
        color: active
          ? style.textDecorationColor
          : fill
            ? getComputedStyle(fill).backgroundColor
            : style.borderColor,
        label: el.className || el.tagName,
      });
    }
    return probes;
  });
  // Measure the background beneath the ring without the outline itself.
  await theme.blur();
  // Chrome can repeat the first rows beyond 16,384 physical pixels.
  // Clip tall trackers into strips so every probe samples its own row.
  const { width, height, strip } = await page.evaluate(() => ({
    width: document.documentElement.scrollWidth,
    height: document.documentElement.scrollHeight,
    strip: Math.floor(12000 / devicePixelRatio),
  }));
  const rows: Buffer[] = [];
  for (let y = 0; y < height; y += strip) {
    const image = await page.screenshot({
      fullPage: true,
      clip: { x: 0, y, width, height: Math.min(strip, height - y) },
      scale: "css",
      style:
        "* { -webkit-text-fill-color:transparent!important; text-decoration-color:transparent!important }",
    });
    rows.push(await sharp(image).removeAlpha().raw().toBuffer());
  }
  const data = Buffer.concat(rows);
  assert.equal(data.length, width * height * 3);
  const min = { normal: Infinity, large: Infinity, ui: Infinity };
  for (const { x, y, kind, color, label } of probes) {
    const offset = (Math.floor(y) * width + Math.floor(x)) * 3;
    const a = luminance(color.match(/[\d.]+/g)!.map(Number));
    const b = luminance([...data.subarray(offset, offset + 3)]);
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    assert.ok(
      ratio >= (kind === "normal" ? 4.5 : 3),
      page.url() +
        " " +
        label +
        " " +
        color +
        " ratio " +
        ratio +
        " at " +
        x +
        "," +
        y,
    );
    min[kind] = Math.min(min[kind], ratio);
  }
  assert.ok(
    Number.isFinite(min.normal) &&
      Number.isFinite(min.large) &&
      Number.isFinite(min.ui),
  );
  console.log(
    page.url(),
    page.viewportSize()?.width,
    (await page.locator("html.dark").count()) ? "dark" : "light",
    min,
  );
}
