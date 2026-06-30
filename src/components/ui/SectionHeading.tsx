export default function SectionHeading({
  eyebrow,
  title,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="font-[var(--font-display)] text-3xl md:text-4xl text-[var(--color-paper)]">
        {title}
      </h2>
    </div>
  );
}
