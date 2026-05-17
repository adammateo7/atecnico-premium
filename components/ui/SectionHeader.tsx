import { AnimatedReveal } from "./AnimatedReveal";

type Props = {
  eyebrow: string;
  title: string;
  titleAccent: string;
  description?: string;
  align?: "left" | "center";
  size?: "default" | "large";
  light?: boolean;
};

export function SectionHeader({
  eyebrow,
  title,
  titleAccent,
  description,
  align = "left",
  size = "default",
  light = false,
}: Props) {
  const alignClass = align === "center" ? "text-center mx-auto items-center" : "";
  const titleClass = size === "large" ? "heading-hero" : "heading-display";
  const textClass = light ? "text-black-soft" : "text-aluminum-100";

  return (
    <AnimatedReveal className={`mb-20 flex max-w-4xl flex-col ${alignClass}`}>
      <p className="eyebrow mb-5">{eyebrow}</p>
      <h2 className={`${titleClass} ${textClass}`}>
        {title}{" "}
        <span className="metallic-text italic">{titleAccent}</span>
      </h2>
      {description && (
        <p className="text-body-lg mt-8 max-w-2xl">{description}</p>
      )}
      <div className={`mt-10 h-px w-20 shimmer-line ${align === "center" ? "mx-auto" : ""}`} />
    </AnimatedReveal>
  );
}
