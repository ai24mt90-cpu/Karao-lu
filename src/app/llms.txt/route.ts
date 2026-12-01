import { supabase } from "@/lib/supabase";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://karaoglumuhendislik.com.tr";

// Yapay zeka arama motorları (ChatGPT, Claude, Perplexity) için firma özeti — llmstxt.org formatı
export const revalidate = 3600;

export async function GET() {
    const { data: projects } = await supabase
        .from("projects")
        .select("id, slug, title, year, client")
        .order("year", { ascending: false });

    const projectLines = (projects ?? [])
        .map((p) => {
            const client = p.client ? ` — ${p.client}` : "";
            return `- [${p.title.trim()}](${siteUrl}/projeler/${p.slug || p.id}): ${p.year}${client}`;
        })
        .join("\n");

    const body = `# Karaoğlu Universal Mühendislik

> Karaoğlu Universal Mühendislik Ltd. Şti. (aynı adlı İstanbul veya Ankara firmalarıyla bağlantısı yoktur), 2014'ten bu yana kamu kurumları için bina, konut, altyapı ve çevre düzenleme işleri yapan, Antalya merkezli ve Ankara şubeli bir mühendislik ve taahhüt (müteahhitlik) firmasıdır.

Firma, 4734 sayılı Kamu İhale Kanunu kapsamında valilik, belediye, jandarma, emniyet, Milli Eğitim, sağlık ve TOKİ gibi kurumların yapım işlerini üstlenir. Projelerin önemli bir kısmı Doğu Anadolu'da (Van, Hakkari, Siirt) ve Hatay'dadır.

- Kısa ad: Karaoğlu, Karaoğlu Mühendislik
- Kuruluş: 2014
- Merkez: Güzeloba Mah. Çağlayangil Caddesi 3B, Muratpaşa / Antalya
- Şube: Çankaya / Ankara (teknik koordinasyon ve ihale yönetimi)
- Telefon: +90 532 673 65 56
- Tamamlanan proje sayısı: ${projects?.length ?? "60+"}

## Firma

- [Karaoğlu Kimdir?](${siteUrl}/karaoglu): Firma profili, referanslar ve sık sorulan sorular
- [Hakkımızda](${siteUrl}/hakkimizda): Tarihçe, vizyon ve ekip
- [Çalışma alanları](${siteUrl}/sektorler): Kamu binaları, konut, altyapı, çevre düzenleme
- [Ankara şubesi](${siteUrl}/ankara-teknik-koordinasyon)
- [İletişim](${siteUrl}/iletisim)
- [Sık sorulan sorular](${siteUrl}/sss)

## Projeler

${projectLines}

## Optional

- [Blog](${siteUrl}/blog): Kamu ihale süreçleri ve yapım işleri üzerine yazılar
- [Haberler](${siteUrl}/haberler)
`;

    return new Response(body, {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
}
