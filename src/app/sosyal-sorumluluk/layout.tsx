import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Sosyal Sorumluluk",
    description: "Karaoğlu Universal Mühendislik'in eğitim, çevre ve toplum yararına yürüttüğü sosyal sorumluluk çalışmaları.",
    openGraph: { title: "Sosyal Sorumluluk", description: "Karaoğlu Universal Mühendislik'in eğitim, çevre ve toplum yararına yürüttüğü sosyal sorumluluk çalışmaları." },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
