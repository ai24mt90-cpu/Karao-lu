import { cache } from "react";
import { supabase } from "@/lib/supabase";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export interface BlogPost {
    id: string;
    slug?: string | null;
    title: string;
    excerpt?: string | null;
    content?: string | null;
    category?: string | null;
    image_url?: string | null;
    created_at: string;
    published_at?: string | null;
}

export interface Project {
    id: string;
    title: string;
    slug?: string | null;
    category: string;
    location: string;
    year: string;
    status: string;
    client?: string;
    area?: string;
    contract_value?: string | null;
    content?: string;
}

export interface NewsItem {
    id: string;
    slug?: string | null;
    title: string;
    summary?: string | null;
    content?: string | null;
    category?: string | null;
    image_url?: string | null;
    created_at: string;
    published_at?: string | null;
}

export interface ProjectImage {
    image_url: string;
    is_cover: boolean;
}

// Eski linkler UUID, yenileri slug kullanıyor — ikisini de kabul et
async function findByIdOrSlug<T>(table: string, param: string, publishedOnly = false): Promise<T | null> {
    const key = decodeURIComponent(param);
    let query = supabase.from(table).select("*").limit(1);
    if (publishedOnly) query = query.eq("is_published", true);
    const { data, error } = UUID_RE.test(key)
        ? await query.or(`id.eq.${key},slug.eq.${key}`)
        : await query.eq("slug", key);

    if (error) {
        console.error(`${table} fetch error:`, error);
        return null;
    }
    return (data?.[0] as T) ?? null;
}

export const getBlogPost = cache((param: string) => findByIdOrSlug<BlogPost>("blog_posts", param));

export const getNewsItem = cache((param: string) => findByIdOrSlug<NewsItem>("news", param, true));

export const getProject = cache(async (param: string) => {
    const project = await findByIdOrSlug<Project>("projects", param);
    if (!project) return null;

    const { data: images } = await supabase
        .from("project_images")
        .select("image_url, is_cover")
        .eq("project_id", project.id);

    return { project, images: (images ?? []) as ProjectImage[] };
});

export function toDescription(...candidates: (string | null | undefined)[]): string | undefined {
    const text = candidates.find((c) => c && c.trim());
    if (!text) return undefined;
    const plain = text.replace(/[#*_>`\[\]()!-]/g, "").replace(/\s+/g, " ").trim();
    return plain.length > 160 ? `${plain.slice(0, 157).trimEnd()}…` : plain;
}

// Kısaltmalar büyük harf kalsın; bağlaçlar küçük
const KEEP_UPPER = new Set(["TOKİ", "ENH", "KGYS", "MOBESE", "BSK", "ÇPL", "KBRN", "YYÜ", "VASKİ", "TES", "ELK", "YİKOB", "AG", "OG", "TRP", "M", "İ.K.N", "J.K.LIĞI", "TİMAR"]);
const KEEP_LOWER = new Set(["ve", "ile", "için", "ya", "da", "de"]);

/** "VAN BEDESTEN ÇARŞISI VE ÇEVRE" → "Van Bedesten Çarşısı ve Çevre" (Türkçe harf kurallarıyla) */
export function toTitleCaseTr(text: string): string {
    const trimmed = text.replace(/\s+/g, " ").trim();
    // Harflerin çoğu küçükse başlık zaten düzgün yazılmış: dokunma
    const letters = trimmed.replace(/[^\p{L}]/gu, "");
    const upper = letters.replace(/[^\p{Lu}]/gu, "").length;
    if (!letters || upper / letters.length < 0.8) return trimmed;
    return trimmed
        .split(" ")
        .map((word, i) =>
            word
                .split(/([-/(])/)
                .map((part) => {
                    if (!part || /^[-/(]$/.test(part)) return part;
                    const bare = part.replace(/[).,]+$/, "");
                    if (KEEP_UPPER.has(bare) || /\d/.test(bare)) return part;
                    const lower = part.toLocaleLowerCase("tr-TR");
                    if (i > 0 && KEEP_LOWER.has(lower)) return lower;
                    return lower.charAt(0).toLocaleUpperCase("tr-TR") + lower.slice(1);
                })
                .join("")
        )
        .join(" ");
}

/** Arama sonucunda kesilmeyecek proje başlığı: en fazla 70 karakter */
export function projectMetaTitle(title: string, location?: string | null): string {
    const suffix = " | Karaoğlu Universal";
    const name = toTitleCaseTr(title);
    const loc = location ? toTitleCaseTr(location) : "";
    const withLoc = loc && !name.toLocaleLowerCase("tr-TR").includes(loc.toLocaleLowerCase("tr-TR")) ? `${name} – ${loc}` : name;
    for (const candidate of [withLoc + suffix, name + suffix, withLoc, name]) {
        if (candidate.length <= 70) return candidate;
    }
    const cut = name.slice(0, 69);
    return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s\-+(/,.–]+$/, "")}…`;
}
