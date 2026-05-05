import { useState, useMemo, useCallback, useRef } from "react";
import { CheckCircle2, Circle, ChevronDown, ChevronUp, FileText, Lightbulb, BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import AppLayout from "@/components/app-layout";
import { useAuth } from "@/lib/auth-context";
import { getProgress, toggleCompetency, saveNote } from "@/lib/storage";
import { COMPETENCIES, COMPETENCY_CATEGORIES } from "@/lib/data";

const CATEGORY_COLORS: Record<string, string> = {
  "Clinical Skills": "bg-blue-50 border-blue-200",
  "Professional Conduct": "bg-purple-50 border-purple-200",
  "Documentation and Record Keeping": "bg-amber-50 border-amber-200",
  "Communication": "bg-green-50 border-green-200",
  "Health and Safety": "bg-red-50 border-red-200",
};

const CATEGORY_BADGE: Record<string, string> = {
  "Clinical Skills": "bg-blue-100 text-blue-700",
  "Professional Conduct": "bg-purple-100 text-purple-700",
  "Documentation and Record Keeping": "bg-amber-100 text-amber-700",
  "Communication": "bg-green-100 text-green-700",
  "Health and Safety": "bg-red-100 text-red-700",
};

interface CompetencyItemProps {
  comp: typeof COMPETENCIES[0];
  completed: boolean;
  note: string;
  onToggle: (id: string) => void;
  onNoteChange: (id: string, note: string) => void;
}

function CompetencyItem({ comp, completed, note, onToggle, onNoteChange }: CompetencyItemProps) {
  const [expanded, setExpanded] = useState(false);
  const [localNote, setLocalNote] = useState(note);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function handleNoteChange(val: string) {
    setLocalNote(val);
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      onNoteChange(comp.id, val);
    }, 500);
  }

  const hasDetail = comp.evidence || comp.inPractice || comp.nmcFramework;

  return (
    <div
      className={`rounded-lg border transition-all ${completed ? "bg-white/80 border-green-200" : "bg-white border-transparent hover:border-[hsl(214,20%,88%)]"}`}
      data-testid={`competency-item-${comp.id}`}
    >
      {/* Main row */}
      <div className="flex items-start gap-3 p-3">
        <button
          onClick={() => onToggle(comp.id)}
          className="flex-shrink-0 mt-0.5 cursor-pointer focus:outline-none"
          data-testid={`checkbox-competency-${comp.id}`}
          aria-label={completed ? "Mark incomplete" : "Mark complete"}
        >
          {completed ? (
            <CheckCircle2 className="w-5 h-5 text-green-500" />
          ) : (
            <Circle className="w-5 h-5 text-muted-foreground/40" />
          )}
        </button>
        <div className="flex-1 min-w-0">
          <div className={`text-sm font-medium ${completed ? "text-green-700 line-through decoration-green-300" : "text-[hsl(213,31%,15%)]"}`}>
            {comp.title}
          </div>
          <div className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{comp.description}</div>
        </div>
        {hasDetail && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex-shrink-0 text-muted-foreground hover:text-[hsl(211,100%,40%)] transition-colors p-0.5"
            data-testid={`expand-competency-${comp.id}`}
            aria-label={expanded ? "Collapse detail" : "Expand detail"}
          >
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        )}
      </div>

      {/* Expanded detail */}
      {expanded && hasDetail && (
        <div className="px-3 pb-3 space-y-3 border-t border-[hsl(214,20%,92%)] pt-3 ml-8">
          {comp.evidence && (
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <FileText className="w-3.5 h-3.5 text-[hsl(211,100%,40%)]" />
                <span className="text-xs font-semibold text-[hsl(213,31%,20%)]">Evidence to collect</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{comp.evidence}</p>
            </div>
          )}
          {comp.inPractice && (
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                <span className="text-xs font-semibold text-[hsl(213,31%,20%)]">In practice</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{comp.inPractice}</p>
            </div>
          )}
          {comp.nmcFramework && (
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <BookOpen className="w-3.5 h-3.5 text-purple-500" />
                <span className="text-xs font-semibold text-[hsl(213,31%,20%)]">NMC / Professional framework</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{comp.nmcFramework}</p>
            </div>
          )}
        </div>
      )}

      {/* Notes area */}
      <div className="px-3 pb-3 ml-8">
        <Textarea
          placeholder="Add a personal note — e.g. date practiced, where you demonstrated this, supervisor feedback..."
          value={localNote}
          onChange={(e) => handleNoteChange(e.target.value)}
          className="text-xs min-h-[56px] resize-none border-dashed border-[hsl(214,20%,82%)] focus:border-[hsl(211,100%,40%)] bg-[hsl(210,20%,99%)] placeholder:text-muted-foreground/50"
          data-testid={`note-input-${comp.id}`}
        />
        {localNote.trim() && (
          <p className="text-[10px] text-muted-foreground mt-1">Note saved automatically</p>
        )}
      </div>
    </div>
  );
}

export default function Competencies() {
  const { user } = useAuth();
  const [progressState, setProgressState] = useState(() => {
    if (!user) return { userId: "", completedIds: [] as string[], notes: {} as Record<string, string> };
    return getProgress(user.id);
  });
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const handleToggle = useCallback((id: string) => {
    if (!user) return;
    const updated = toggleCompetency(user.id, id);
    setProgressState({ ...updated });
  }, [user]);

  const handleNoteChange = useCallback((competencyId: string, note: string) => {
    if (!user) return;
    const updated = saveNote(user.id, competencyId, note);
    setProgressState({ ...updated });
  }, [user]);

  const categoryStats = useMemo(() => {
    return COMPETENCY_CATEGORIES.map((cat) => {
      const items = COMPETENCIES.filter((c) => c.category === cat);
      const done = items.filter((c) => progressState.completedIds.includes(c.id)).length;
      return { cat, total: items.length, done, pct: Math.round((done / items.length) * 100) };
    });
  }, [progressState]);

  const displayedCategories = activeCategory ? [activeCategory] : COMPETENCY_CATEGORIES;

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Page header */}
        <div>
          <h1 className="text-2xl font-bold text-[hsl(213,31%,15%)]">Competency Checklist</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Track your progress across all NHS-aligned clinical competencies. Check off each one as you demonstrate it and add personal notes. Click the arrow to see evidence guidance and NMC framework references.
          </p>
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
            data-testid="filter-all"
          >
            All Categories
          </button>
          {COMPETENCY_CATEGORIES.map((cat) => (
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

        {/* Category sections */}
        {displayedCategories.map((cat) => {
          const stats = categoryStats.find((s) => s.cat === cat)!;
          const items = COMPETENCIES.filter((c) => c.category === cat);
          const colorClass = CATEGORY_COLORS[cat] ?? "bg-gray-50 border-gray-200";
          const badgeClass = CATEGORY_BADGE[cat] ?? "bg-gray-100 text-gray-700";

          return (
            <Card key={cat} className={`border ${colorClass}`} data-testid={`category-section-${cat.replace(/\s+/g, "-").toLowerCase()}`}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <CardTitle className="text-base font-semibold text-[hsl(213,31%,15%)]">{cat}</CardTitle>
                  <div className="flex items-center gap-2">
                    <Badge className={`${badgeClass} border-0 font-semibold`} data-testid={`category-pct-${cat.replace(/\s+/g, "-").toLowerCase()}`}>
                      {stats.done}/{stats.total} — {stats.pct}%
                    </Badge>
                  </div>
                </div>
                <Progress value={stats.pct} className="h-1.5 mt-2" />
              </CardHeader>
              <CardContent className="space-y-2">
                {items.map((comp) => (
                  <CompetencyItem
                    key={comp.id}
                    comp={comp}
                    completed={progressState.completedIds.includes(comp.id)}
                    note={progressState.notes?.[comp.id] ?? ""}
                    onToggle={handleToggle}
                    onNoteChange={handleNoteChange}
                  />
                ))}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </AppLayout>
  );
}
