import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { items } from "../data";
import { ItemArtwork } from "./Artwork";

describe("item illustrations", () => {
  it("loads a separate local WebP by stable ID for each item", () => {
    for (const item of items) {
      const html = renderToStaticMarkup(<ItemArtwork item={item} />);
      expect(html).toContain(`/thumbnails/${item.id}.webp`);
      expect(html).toContain('loading="lazy"');
      expect(html).toContain('width="720"');
      expect(html).toContain('height="405"');
    }
  });

  it("loads the main detail image immediately with a descriptive label", () => {
    const item = items[0];
    const html = renderToStaticMarkup(<ItemArtwork item={item} eager />);
    expect(html).toContain('loading="eager"');
    expect(html).toContain(`alt="${item.name}のイメージ図"`);
  });

  it("keeps the category drawing when no thumbnail is registered", () => {
    const item = { ...items[0], id: "missing-artwork" };
    const html = renderToStaticMarkup(<ItemArtwork item={item} />);
    expect(html).not.toContain("<img");
    expect(html).toContain("<svg");
    expect(html).toContain("分類図");
  });
});
