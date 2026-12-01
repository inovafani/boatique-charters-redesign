import type { Metadata } from "next";

/** Page metadata with a self-referencing canonical (fixes the "missing canonical" audit item). */
export const meta = (title: string, description: string, path: string, image?: string): Metadata => ({
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: "Boatique Charters", type: "website", ...(image && { images: [image] }) },
});
