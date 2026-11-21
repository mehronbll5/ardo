import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  title: string;
  text?: string | undefined;
  image: string;
  to?: string | undefined;
  params?: Record<string, string> | undefined;
  className?: string;
};

/** Photo tile with a brand gradient veil, title and short description over the image. */
export function PhotoCard({ title, text, image, to, params, className = "" }: Props) {
  const inner: ReactNode = (
    <>
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.06]"
      />
      <div className="bg-gradient-photo absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col p-6">
        <h3 className="text-photo text-lg font-bold leading-snug [overflow-wrap:anywhere] md:text-xl">{title}</h3>
        {text && <p className="mt-2 line-clamp-2 text-sm font-medium text-on-dark-muted">{text}</p>}
        {to && (
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-on-dark">
            Муфассал
            <span className="glass-dark grid h-8 w-8 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </span>
        )}
      </div>
    </>
  );
  const base = `group relative block h-64 overflow-hidden rounded-3xl bg-brand-deep shadow-soft transition-all duration-500 ease-soft hover:-translate-y-1 hover:shadow-elevated ${className}`;
  return to ? (
    <Link to={to} params={params as never} className={base}>
      {inner}
    </Link>
  ) : (
    <div className={base}>{inner}</div>
  );
}
