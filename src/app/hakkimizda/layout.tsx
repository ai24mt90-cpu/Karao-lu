import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Hakkımızda – Antalya Merkezli Kamu Müteahhidi",
    description: "2014'ten beri Antalya'da altyapı, üstyapı, kamu ve konut mühendislik hizmetleri sunan deneyimli mühendislik firması.",
    openGraph: {
        title: "Karaoğlu Universal Mühendislik – Antalya Merkez Mühendislik",
        description: "2014'ten beri Antalya'da altyapı, üstyapı, kamu ve konut mühendislik hizmetleri sunan deneyimli mühendislik firması.",
    },
};

export default function HakkimizdaLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
