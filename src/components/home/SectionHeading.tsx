import Link from "next/link";
import Arrow from "./Arrow";

type Props = {
  eyebrow: string;
  title: string;
  copy?: string;
  action?: { label: string; href: string };
};

export default function SectionHeading({ eyebrow, title, copy, action }: Props) {
  return (
    <div className="section-heading" data-reveal>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      <div className="heading-side">
        {copy && <p>{copy}</p>}
        {action && (
          <Link className="inline-link" href={action.href}>
            {action.label} <Arrow />
          </Link>
        )}
      </div>
    </div>
  );
}