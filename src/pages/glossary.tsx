import { useState, useMemo } from "react";
import { Search, BookMarked } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import AppLayout from "@/components/app-layout";
import { GLOSSARY_TERMS } from "@/lib/data";

const CATEGORY_COLORS: Record<string, string> = {
  Clinical: "bg-blue-100 text-blue-700",
  "Infection Control": "bg-teal-100 text-teal-700",
  Cardiovascular: "bg-red-100 text-red-700",
  "Clinical Skills": "bg-indigo-100 text-indigo-700",
  Respiratory: "bg-cyan-100 text-cyan-700",
  Renal: "bg-purple-100 text-purple-700",
  Dermatology: "bg-orange-100 text-orange-700",
  Haematology: "bg-rose-100 text-rose-700",
  Assessment: "bg-amber-100 text-amber-700",
  Pharmacology: "bg-green-100 text-green-700",
  Communication: "bg-violet-100 text-violet-700",
  Emergency: "bg-red-100 text-red-700",
  Speciality: "bg-pink-100 text-pink-700",
};

export default function Glossary() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(GLOSSARY_TERMS.map((t) => t.category)));
    return cats.sort();
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return GLOSSARY_TERMS.filter((t) => {
      const matchesSearch = !q || t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q);
      const matchesCat = !activeCategory || t.category === activeCategory;
      return matchesSearch && matchesCat;
    }).sort((a, b) => a.term.localeCompare(b.term));
  }, [search, activeCategory]);

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-[hsl(213,31%,15%)]">Clinical Terminology Glossary</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            {GLOSSARY_TERMS.length} key clinical terms you will encounter on NHS placement, with clear student-focused definitions.
          </p>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search terms or definitions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            data-testid="input-glossary-search"
          />
        </div>

        {/* Category filter chips */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${
              activeCategory === null
                ? "bg-[hsl(211,100%,40%)] text-white border-[hsl(211,100%,40%)]"
                : "bg-white text-muted-foreground border-border hover:border-[hsl(211,100%,40%)] hover:text-[hsl(211,100%,40%)]"
            }`}
            data-testid="filter-all-glossary"
          >
            All ({GLOSSARY_TERMS.length})
          </button>
          {categories.map((cat) => {
            const count = GLOSSARY_TERMS.filter((t) => t.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(activeCategory === cat ? null : cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${
                  activeCategory === cat
                    ? "bg-[hsl(211,100%,40%)] text-white border-[hsl(211,100%,40%)]"
                    : "bg-white text-muted-foreground border-border hover:border-[hsl(211,100%,40%)] hover:text-[hsl(211,100%,40%)]"
                }`}
                data-testid={`filter-cat-${cat.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* Results count */}
        {(search || activeCategory) && (
          <p className="text-sm text-muted-foreground" data-testid="text-glossary-results">
            Showing {filtered.length} of {GLOSSARY_TERMS.length} terms
          </p>
        )}

        {/* Terms list */}
        {filtered.length === 0 ? (
          <div className="text-center py-12">
            <BookMarked className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-muted-foreground font-medium">No terms found</p>
            <p className="text-sm text-muted-foreground/70 mt-1">Try a different search term or clear your filters.</p>
          </div>
        ) : (
          <div className="space-y-3" data-testid="glossary-terms-list">
            {filtered.map((term) => {
              const badgeColor = CATEGORY_COLORS[term.category] ?? "bg-gray-100 text-gray-700";
              return (
                <div
                  key={term.id}
                  className="bg-white rounded-xl border border-[hsl(214,20%,90%)] p-5 hover:shadow-sm transition-shadow"
                  data-testid={`glossary-term-${term.id}`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-bold text-[hsl(211,100%,40%)] text-base leading-tight">{term.term}</h3>
                    <Badge className={`${badgeColor} border-0 text-xs flex-shrink-0`}>{term.category}</Badge>
                  </div>
                  <p className="text-sm text-[hsl(213,20%,35%)] leading-relaxed">{term.definition}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
