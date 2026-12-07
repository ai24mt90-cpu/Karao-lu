import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Sık Sorulan Sorular",
    description: "Karaoğlu Universal Mühendislik'in hizmetleri, kamu projeleri, çalışma bölgeleri ve iletişim süreçleri hakkında sık sorulan sorular.",
    openGraph: { title: "Sık Sorulan Sorular", description: "Karaoğlu Universal Mühendislik'in hizmetleri, kamu projeleri, çalışma bölgeleri ve iletişim süreçleri hakkında sık sorulan sorular." },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
