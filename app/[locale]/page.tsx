import { notFound } from "next/navigation";
import { BrandDashboardHome } from "@/components/sections/BrandDashboardHome";
import { isValidLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = await getDictionary(locale as Locale);

  return <BrandDashboardHome dict={dict} locale={locale as Locale} />;
}
