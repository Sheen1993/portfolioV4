type Props = { id: string; eyebrow: string; title: string; intro?: string };

export default function SectionHeading({ id, eyebrow, title, intro }: Props) {
  return (
    <div className="max-w-2xl" data-reveal>
      <p className="type-eyebrow">{eyebrow}</p>
      <h2 id={id} className="type-title mt-3">
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}
