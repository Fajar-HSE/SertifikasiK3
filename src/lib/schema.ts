import { site, whatsappReady, whatsappDigits } from "../config/site";

const abs = (path: string) => new URL(path, site.url).toString();

export const ids = {
  org: `${site.url}/#organisasi`,
  web: `${site.url}/#situs`,
  logo: `${site.url}/#logo`,
};

export function imageObject(opts: {
  id?: string;
  url: string;
  width: number;
  height: number;
  caption: string;
  name?: string;
}) {
  return {
    "@type": "ImageObject",
    ...(opts.id ? { "@id": opts.id } : {}),
    url: opts.url,
    contentUrl: opts.url,
    width: opts.width,
    height: opts.height,
    caption: opts.caption,
    ...(opts.name ? { name: opts.name } : {}),
    inLanguage: site.lang,
  };
}

export function organizationNode() {
  return {
    "@type": "Organization",
    "@id": ids.org,
    name: site.name,
    url: site.url,
    description: site.description,
    parentOrganization: {
      "@type": "Organization",
      name: site.operator.name,
      url: site.operator.url,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.operator.jalan,
      addressLocality: site.operator.kota,
      addressCountry: "ID",
    },
    email: site.email,
    foundingDate: site.foundedYear,
    logo: imageObject({
      id: ids.logo,
      url: abs("/icon-512.png"),
      width: 512,
      height: 512,
      caption: `Logo ${site.name}`,
    }),
    image: { "@id": ids.logo },
    knowsAbout: [
      "Sertifikasi kompetensi K3",
      "Keselamatan dan kesehatan kerja",
      "BNSP",
      "LSP",
      "SMK3",
      "ISO 45001",
    ],
    ...(whatsappReady
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer support",
            telephone: `+${whatsappDigits}`,
            email: site.email,
            availableLanguage: "id",
          },
        }
      : {}),
  };
}

export function webSiteNode() {
  return {
    "@type": "WebSite",
    "@id": ids.web,
    name: site.name,
    alternateName: `${site.name} Portal Informasi Sertifikasi K3`,
    url: site.url,
    description: site.description,
    inLanguage: site.lang,
    publisher: { "@id": ids.org },
  };
}

/** Hapus @context dari simpul halaman supaya bisa masuk ke satu @graph. */
export function stripContext<T>(node: T): T {
  if (node && typeof node === "object" && !Array.isArray(node)) {
    const { ["@context"]: _ctx, ...rest } = node as Record<string, unknown>;
    return rest as T;
  }
  return node;
}
