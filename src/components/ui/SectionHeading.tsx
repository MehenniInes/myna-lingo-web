import { Reveal } from "@/components/ui/Reveal";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "start" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: Props) {
  return (
    <Reveal
      className={`mx-auto max-w-2xl ${
        align === "center" ? "text-center" : "text-start"
      }`}
    >
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-wider text-myna-terracotta">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 font-display text-3xl font-bold text-myna-brown sm:text-4xl rtl:leading-snug">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-myna-charcoal/70 sm:text-lg">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}