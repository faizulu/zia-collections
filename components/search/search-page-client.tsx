"use client";

import { POPULAR_SEARCHES } from "@/lib/constants/site";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { useSearchStore } from "@/stores/search-store";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export function SearchPageClient() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const hydrated = useHydrated();
  const recent = useSearchStore((state) => state.recent);
  const addRecent = useSearchStore((state) => state.addRecent);

  function submit(event: FormEvent) {
    event.preventDefault();
    const value = query.trim();
    if (!value) return;
    addRecent(value);
    router.push(`/search?q=${encodeURIComponent(value)}`);
  }

  return (
    <Container className="py-16">
      <h1 className="font-serif text-4xl">Search</h1>
      <form onSubmit={submit} className="mt-8 max-w-xl">
        <label className="sr-only" htmlFor="search-page">
          Search products
        </label>
        <Input
          id="search-page"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="black abaya, nida, eid, mother daughter…"
        />
      </form>
      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <div>
          <p className="eyebrow mb-3">Recent searches</p>
          {hydrated && recent.length ? (
            <ul className="space-y-2">
              {recent.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    className="text-sm hover:text-accent"
                    onClick={() => {
                      addRecent(item);
                      router.push(`/search?q=${encodeURIComponent(item)}`);
                    }}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">Your recent searches will appear here.</p>
          )}
        </div>
        <div>
          <p className="eyebrow mb-3">Popular searches</p>
          <ul className="space-y-2">
            {POPULAR_SEARCHES.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  className="text-sm hover:text-accent"
                  onClick={() => {
                    addRecent(item);
                    router.push(`/search?q=${encodeURIComponent(item)}`);
                  }}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Container>
  );
}
