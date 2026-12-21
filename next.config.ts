import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  // Configure page extensions to include MDX
  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],

  // Optional: Enable static export for GitHub Pages backup
  // Uncomment when ready to deploy
  // output: 'export',
  // images: {
  //   unoptimized: true,
  // },
};

// Plugin names are strings so Turbopack can serialize them.
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-frontmatter", "remark-gfm"],
    rehypePlugins: ["rehype-highlight"],
  },
});

export default withMDX(nextConfig);
