import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { nav, posts } from "@/data/site";

type Result = { label: string; to: string; params?: { slug: string } };

const pages: Result[] = nav.flatMap((n) => [
  ...(n.to ? [{ label: n.label, to: n.to }] : []),
  ...(n.children ?? []).filter((c) => c.to).map((c) => ({ label: c.label, to: c.to! })),
]);

export function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    const p = pages.filter((r) => r.label.toLowerCase().includes(term));
    const n: Result[] = posts
      .filter((post) => (post.title + " " + post.excerpt).toLowerCase().includes(term))
      .map((post) => ({ label: post.title, to: "/news/$slug", params: { slug: post.slug } }));
    return [...p, ...n];
  }, [q]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogTitle className="text-primary">Ҷустуҷӯ</DialogTitle>
        <Input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ҷустуҷӯ дар сомона…" />
        <div className="max-h-72 space-y-1 overflow-y-auto">
          {q && results.length === 0 && <p className="py-4 text-sm text-muted-foreground">Ҳеҷ чиз ёфт нашуд.</p>}
          {results.map((r) => (
            <Link
              key={r.label + r.to}
              to={r.to}
              params={r.params as never}
              onClick={() => onOpenChange(false)}
              className="block rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-primary"
            >
              {r.label}
            </Link>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
