import { notFound } from "next/navigation";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Emergency } from "@/components/sections/Emergency";
import { Services } from "@/components/sections/Services";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { Technicians } from "@/components/sections/Technicians";
import { Fleet } from "@/components/sections/Fleet";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { ServiceZones } from "@/components/sections/ServiceZones";
import { BookingSection } from "@/components/sections/BookingSection";
import { Contact } from "@/components/sections/Contact";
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

  return (
    <>
      <Hero dict={dict} locale={locale as Locale} />
      <Stats dict={dict} />
      <Emergency dict={dict} />
      <Services dict={dict} />
      <ProjectGallery dict={dict} />
      <Technicians dict={dict} />
      <Fleet dict={dict} />
      <Gallery dict={dict} />
      <Testimonials dict={dict} />
      <ServiceZones dict={dict} />
      <BookingSection dict={dict} locale={locale as Locale} />
      <Contact dict={dict} />
    </>
  );
}
