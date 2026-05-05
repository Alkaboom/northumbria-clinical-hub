import { useState } from "react";
import { ExternalLink, BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import AppLayout from "@/components/app-layout";
import { RESOURCES, RESOURCE_CATEGORIES } from "@/lib/data";

const CATEGORY_COLORS: Record<string, { bg: string; badge: string; icon: string }> = {
  "Placement Preparation": { bg: "bg-blue-50 border-blue-100", badge: "bg-blue-100 text-blue-700", icon: "text-[hsl(211,100%,40%)]" },
  "Clinical Frameworks": { bg: "bg-purple-50 border-purple-100", badge: "bg-purple-100 text-purple-700", icon: "text-purple-600" },
  "NHS Guidelines": { bg: "bg-green-50 border-green-100", badge: "bg-green-100 text-green-700", icon: "text-green-600" },
  "Professional Standards": { bg: "bg-amber-50 border-amber-100", badge: "bg-amber-100 text-amber-700", icon: "text-amber-600" },
};

export default function Resources() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const displayedCategories = activeCategory ? [activeCategory] : RESOURCE_CATEGORIES;

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-[hsl(213,31%,15%)]">Resource Library</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Curated NHS and university resources to help you prepare for clinical placement. Organised by topic for easy access.
          </p>
        </div>

        {/* Filter chips */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${
              activeCategory === null
                ? "bg-[hsl(211,100%,40%)] text-white border-[hsl(211,100%,40%)]"
                : "bg-white text-muted-foreground border-border hover:border-[hsl(211,100%,40%)] hover:text-[hsl(211,100%,40%)]"
            }`}
            data-testid="filter-all-resources"
          >
            All Categories
          </button>
          {RESOURCE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(activeCategory === cat ? null : cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${
                activeCategory === cat
                  ? "bg-[hsl(211,100%,40%)] text-white border-[hsl(211,100%,40%)]"
                  : "bg-white text-muted-foreground border-border hover:border-[hsl(211,100%,40%)] hover:text-[hsl(211,100%,40%)]"
              }`}
              data-testid={`filter-${cat.replace(/\s+/g, "-").toLowerCase()}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Resource sections */}
        {displayedCategories.map((cat) => {
          const items = RESOURCES.filter((r) => r.category === cat);
          const colors = CATEGORY_COLORS[cat] ?? { bg: "bg-gray-50 border-gray-100", badge: "bg-gray-100 text-gray-700", icon: "text-gray-500" };

          return (
            <div key={cat}>
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className={`w-4 h-4 ${colors.icon}`} />
                <h2 className="font-semibold text-[hsl(213,31%,15%)]">{cat}</h2>
                <span className="text-xs text-muted-foreground">({items.length} resources)</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-4" data-testid={`resource-section-${cat.replace(/\s+/g, "-").toLowerCase()}`}>
                {items.map((resource) => (
                  <Card key={resource.id} className={`border ${colors.bg} hover:shadow-md transition-shadow`} data-testid={`resource-card-${resource.id}`}>
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-sm font-semibold text-[hsl(213,31%,15%)] leading-snug">{resource.title}</CardTitle>
                        <Badge className={`${colors.badge} border-0 text-xs flex-shrink-0 font-medium`}>{resource.type}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-xs text-muted-foreground leading-relaxed mb-4">{resource.description}</p>
                      <a href={resource.url} target="_blank" rel="noopener noreferrer" data-testid={`link-resource-${resource.id}`}>
                        <Button size="sm" variant="outline" className="text-xs gap-1.5 h-7 border-current/20 hover:bg-white">
                          <ExternalLink className="w-3 h-3" />
                          Visit Resource
                        </Button>
                      </a>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </AppLayout>
  );
}
