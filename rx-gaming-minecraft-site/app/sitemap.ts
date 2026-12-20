import { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { realms } from "@/lib/realms";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/store/main", ...realms.map(realm => `/store/${realm.id}`), "/insanecraft", "/rlcraft", "/atm10-tts", "/server-details", "/careers", "/changelog", "/voucher", "/documents/1", "/documents/2", "/documents/3", "/documents/4"].map(path => ({ url: new URL(path, siteUrl).href, changeFrequency: "weekly", priority: path === "/" ? 1 : .6 }));
}
