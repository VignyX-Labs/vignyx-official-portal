import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VignyX Labs: Pharmacy & Pharma Software",
    short_name: "VignyX",
    description:
      "Pharmacy billing software and pharma ERP for India: billing, stock, AI bill reading, purchasing, payments and GST.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#4338ca",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
