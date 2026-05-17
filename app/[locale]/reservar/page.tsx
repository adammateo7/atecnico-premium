import { notFound } from "next/navigation";
import { BookingSection } from "@/components/sections/BookingSection";
import { isValidLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function ReservarPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = await getDictionary(locale as Locale);

  return (
    <BookingSection dict={dict} locale={locale as Locale} fullPage />
  );
}
