import { useMemo } from "react";
import { Link } from "wouter";
import { CheckSquare, BookOpen, BookMarked, BarChart2, TrendingUp, Award, Clock, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import AppLayout from "@/components/app-layout";
import WelcomeModal from "@/components/welcome-modal";
import { useAuth } from "@/lib/auth-context";
import { getProgress } from "@/lib/storage";
import { COMPETENCIES, COMPETENCY_CATEGORIES } from "@/lib/data";

const QUICK_LINKS = [
  { href: "/competencies", label: "Competency Checklist", icon: CheckSquare, desc: "Track your clinical skills", color: "bg-blue-50 text-[hsl(211,100%,40%)] hover:bg-blue-100" },
  { href: "/resources", label: "Resource Library", icon: BookOpen, desc: "NHS preparation materials", color: "bg-purple-50 text-purple-600 hover:bg-purple-100" },
  { href: "/glossary", label: "Clinical Glossary", icon: BookMarked, desc: "Key clinical terminology", color: "bg-green-50 text-green-600 hover:bg-green-100" },
  { href: "/progress", label: "Progress Tracking", icon: BarChart2, desc: "View your readiness charts", color: "bg-amber-50 text-amber-600 hover:bg-amber-100" },
];

function getReadinessLabel(pct: number): { label: string; color: string } {
  if (pct >= 80) return { label: "Placement Ready", color: "bg-green-100 text-green-700" };
  if (pct >= 50) return { label: "In Progress", color: "bg-blue-100 text-blue-700" };
  if (pct >= 20) return { label: "Getting Started", color: "bg-amber-100 text-amber-700" };
  return { label: "Just Begun", color: "bg-gray-100 text-gray-600" };
}

function getMotivationalMessage(pct: number): { message: string; subtext: string; color: string; icon: string } {
  if (pct === 100) return {
    message: "Placement Ready — congratulations!",
    subtext: "You have completed all competencies. You are fully prepared for your NHS clinical placement.",
    color: "bg-green-50 border-green-200 text-green-800",
    icon: "🎉",
  };
  if (pct >= 76) return {
    message: "Almost placement ready.",
    subtext: "You are in the final stretch — keep pushing through your remaining competencies.",
    color: "bg-emerald-50 border-emerald-200 text-emerald-800",
    icon: "🏁",
  };
  if (pct >= 51) return {
    message: "Over halfway there, great work!",
    subtext: "You have passed the halfway mark. Solid progress — keep the momentum going.",
    color: "bg-blue-50 border-blue-200 text-blue-800",
    icon: "💪",
  };
  if (pct >= 26) return {
    message: "Good progress, you are on your way.",
    subtext: "You are building a strong foundation. Each competency you complete brings you closer to placement readiness.",
    color: "bg-sky-50 border-sky-200 text-sky-800",
    icon: "📈",
  };
  return {
    message: "Getting started, keep going!",
    subtext: "Every journey begins with a first step. Work through your competencies and watch your readiness grow.",
    color: "bg-slate-50 border-slate-200 text-slate-700",
    icon: "🚀",
  };
}

export default function Dashboard() {
  const { user } = useAuth();
  const progress = useMemo(() => {
    if (!user) return { userId: "", completedIds: [], notes: {} };
    return getProgress(user.id);
  }, [user]);

  const total = COMPETENCIES.length;
  const completed = progress.completedIds.length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  const { label: readinessLabel, color: readinessColor } = getReadinessLabel(pct);
  const motivation = getMotivationalMessage(pct);

  const categoryStats = useMemo(() => {
    return COMPETENCY_CATEGORIES.map((cat) => {
      const items = COMPETENCIES.filter((c) => c.category === cat);
      const done = items.filter((c) => progress.completedIds.includes(c.id)).length;
      const catPct = items.length > 0 ? Math.round((done / items.length) * 100) : 0;
      return { cat, total: items.length, done, pct: catPct };
    });
  }, [progress]);

  const firstName = user?.name?.split(" ")[0] ?? "Student";

  return (
    <AppLayout>
      <WelcomeModal />
      <div className="space-y-6">
        {/* Welcome header */}
        <div className="bg-gradient-to-r from-[hsl(211,100%,40%)] to-[hsl(211,90%,32%)] rounded-xl p-6 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold mb-1" data-testid="text-welcome-name">Welcome back, {firstName}</h1>
              <p className="text-blue-100 text-sm">Here&apos;s your NHS placement readiness overview.</p>
            </div>
            <Badge className={`${readinessColor} border-0 text-sm font-semibold px-4 py-1.5 self-start sm:self-auto`} data-testid="badge-readiness-label">
              {readinessLabel}
            </Badge>
          </div>

          {/* Overall progress bar */}
          <div className="mt-5">
            <div className="flex justify-between items-center mb-2">
              <span className="text-blue-100 text-sm font-medium">Overall Readiness</span>
              <span className="text-white font-bold text-lg" data-testid="text-readiness-pct">{pct}%</span>
            </div>
            <div className="h-3 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-500"
                style={{ width: `${pct}%` }}
                data-testid="progress-bar-overall"
              />
            </div>
            <div className="flex justify-between mt-1.5 text-xs text-blue-200">
              <span data-testid="text-completed-count">{completed} of {total} competencies completed</span>
              <span>{total - completed} remaining</span>
            </div>
          </div>
        </div>

        {/* Motivational message */}
        <div
          className={`rounded-xl border px-5 py-4 flex items-start gap-3 ${motivation.color}`}
          data-testid="banner-motivational"
        >
          <span className="text-xl flex-shrink-0 mt-0.5">{motivation.icon}</span>
          <div>
            <p className="font-semibold text-sm" data-testid="text-motivational-message">{motivation.message}</p>
            <p className="text-xs mt-0.5 opacity-80">{motivation.subtext}</p>
          </div>
          <Sparkles className="w-4 h-4 flex-shrink-0 ml-auto opacity-50 mt-0.5" />
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Completed", value: completed, icon: <CheckSquare className="w-5 h-5 text-[hsl(211,100%,40%)]" />, bg: "bg-blue-50" },
            { label: "Remaining", value: total - completed, icon: <Clock className="w-5 h-5 text-amber-500" />, bg: "bg-amber-50" },
            { label: "Total Skills", value: total, icon: <Award className="w-5 h-5 text-purple-500" />, bg: "bg-purple-50" },
            { label: "Categories", value: COMPETENCY_CATEGORIES.length, icon: <TrendingUp className="w-5 h-5 text-green-500" />, bg: "bg-green-50" },
          ].map((s) => (
            <Card key={s.label} className="border-[hsl(214,20%,90%)]">
              <CardContent className="p-4">
                <div className={`inline-flex p-2 rounded-lg ${s.bg} mb-3`}>{s.icon}</div>
                <div className="text-2xl font-bold text-[hsl(213,31%,15%)]" data-testid={`stat-${s.label.toLowerCase().replace(" ", "-")}`}>{s.value}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Category breakdown */}
        <Card className="border-[hsl(214,20%,90%)]">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold text-[hsl(213,31%,15%)]">Progress by Category</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {categoryStats.map(({ cat, done, total: catTotal, pct: catPct }) => (
              <div key={cat} data-testid={`category-row-${cat.replace(/\s+/g, "-").toLowerCase()}`}>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-sm font-medium text-[hsl(213,31%,15%)]">{cat}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">{done}/{catTotal}</span>
                    <span className="text-xs font-semibold text-[hsl(211,100%,40%)]">{catPct}%</span>
                  </div>
                </div>
                <Progress value={catPct} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick navigation */}
        <div>
          <h2 className="text-base font-semibold text-[hsl(213,31%,15%)] mb-3">Quick Navigation</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {QUICK_LINKS.map(({ href, label, icon: Icon, desc, color }) => (
              <Link key={href} href={href}>
                <div
                  className={`${color} rounded-xl p-4 cursor-pointer transition-colors border border-transparent hover:border-current/10`}
                  data-testid={`quick-link-${label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <Icon className="w-5 h-5 mb-2" />
                  <div className="font-semibold text-sm">{label}</div>
                  <div className="text-xs opacity-70 mt-0.5">{desc}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
