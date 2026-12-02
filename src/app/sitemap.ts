import type { MetadataRoute } from "next";
import { domain } from "@/config";
import { blogPostOrder, blogPosts } from "@/data/blogs";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${domain}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${domain}/blog/`, changeFrequency: "weekly", priority: 0.8 },
    ...blogPostOrder.map((slug) => ({
      url: `${domain}/blog/${slug}/`,
      lastModified: blogPosts[slug].publishedAt,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
