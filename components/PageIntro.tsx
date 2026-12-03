/**
 * The heading block every new page starts with.
 *
 * One component so the eyebrow, the title and the lede look the same
 * everywhere, and so they can be changed once rather than thirteen times.
 */
export default function PageIntro({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-3 page-title">{title}</h1>
      {lede ? <p className="lede">{lede}</p> : null}
      {children}
    </div>
  );
}
