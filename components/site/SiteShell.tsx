import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { SkipToContent } from "@/components/site/SkipToContent";
import { FloatingWhatsAppButton } from "@/components/site/FloatingWhatsAppButton";

export function SiteShell({
  locale,
  children
}: {
  locale: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <SkipToContent />
      <Navbar locale={locale} />
      <main id="main">{children}</main>
      <Footer locale={locale} />
      <FloatingWhatsAppButton />
    </div>
  );
}
