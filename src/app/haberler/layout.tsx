import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Haberler ve Duyurular",
    description: "Karaoğlu Universal Mühendislik'ten yeni projeler, tamamlanan işler ve şirket duyuruları.",
    openGraph: { title: "Haberler ve Duyurular", description: "Karaoğlu Universal Mühendislik'ten yeni projeler, tamamlanan işler ve şirket duyuruları." },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
