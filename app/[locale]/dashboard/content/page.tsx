import { getTranslations } from "next-intl/server";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCaseStudies, getServices, getTestimonials } from "@/lib/data";

export default async function DashboardContentPage() {
  const t = await getTranslations("contentPage");
  const [services, testimonials, caseStudies] = await Promise.all([getServices(), getTestimonials(), getCaseStudies({ publishedOnly: false })]);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">{t("title")}</h2>
      <p className="text-muted-foreground">{t("description")}</p>
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>{t("servicesLabel")}</CardTitle>
            <CardDescription>{t("tableLabel")}</CardDescription>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">{services.length}</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>{t("testimonialsLabel")}</CardTitle>
            <CardDescription>{t("tableLabel")}</CardDescription>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">{testimonials.length}</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>{t("caseStudiesLabel")}</CardTitle>
            <CardDescription>{t("tableLabel")}</CardDescription>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">{caseStudies.length}</CardContent>
        </Card>
      </div>
    </div>
  );
}
