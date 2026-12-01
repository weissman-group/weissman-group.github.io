import type { Metadata } from "next";

export function pageMetadata(
  title: string,
  description: string,
  pathname: string,
): Metadata {
  const canonical = pathname === "/" ? "/" : `/${pathname.replace(/^\/+|\/+$/g, "")}/`;
  const fullTitle = `${title} · Weissman Research Group`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      siteName: "Weissman Research Group",
      title: fullTitle,
      description,
      url: canonical,
      images: [{ url: "/og.png", width: 1733, height: 907 }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/og.png"],
    },
  };
}
