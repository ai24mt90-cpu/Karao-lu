import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Blog: Kamu İhale ve Yapım İşleri Rehberleri",
    description: "TOKİ ve kamu ihaleleri, hakediş, teminat ve yapım süreçleri üzerine kaynaklı rehber yazılar. Karaoğlu Universal Mühendislik blogu.",
    openGraph: { title: "Blog: Kamu İhale ve Yapım İşleri Rehberleri", description: "TOKİ ve kamu ihaleleri, hakediş, teminat ve yapım süreçleri üzerine kaynaklı rehber yazılar. Karaoğlu Universal Mühendislik blogu." },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
