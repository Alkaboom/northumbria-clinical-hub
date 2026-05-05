import { useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from "recharts";
import { TrendingUp, Award, Target, Printer } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import AppLayout from "@/components/app-layout";
import { useAuth } from "@/lib/auth-context";
import { getProgress } from "@/lib/storage";
import { COMPETENCIES, COMPETENCY_CATEGORIES } from "@/lib/data";

const CATEGORY_COLORS_HEX: Record<string, string> = {
  "Clinical Skills": "#0066cc",
  "Professional Conduct": "#7c3aed",
  "Documentation and Record Keeping": "#d97706",
  "Communication": "#16a34a",
  "Health and Safety": "#dc2626",
};

const RADIAN = Math.PI / 180;
function CustomLabel({ cx, cy, midAngle, innerRadius, outerRadius, percent }: {
  cx: number; cy: number; midAngle: number; innerRadius: number; outerRadius: number; percent: number;
}) {
  if (percent < 0.05) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
      {`${Math.round(percent * 100)}%`}
    </text>
  );
}

function getReadinessLabel(pct: number) {
  if (pct >= 80) return { label: "Placement Ready", color: "bg-green-100 text-green-700" };
  if (pct >= 50) return { label: "On Track", color: "bg-blue-100 text-blue-700" };
  if (pct >= 20) return { label: "In Progress", color: "bg-amber-100 text-amber-700" };
  return { label: "Getting Started", color: "bg-gray-100 text-gray-600" };
}

export default function ProgressPage() {
  const { user } = useAuth();
  const completedIds = useMemo(() => {
    if (!user) return [];
    return getProgress(user.id).completedIds;
  }, [user]);

  const total = COMPETENCIES.length;
  const completed = completedIds.length;
  const overallPct = total > 0 ? Math.round((completed / total) * 100) : 0;
  const { label, color } = getReadinessLabel(overallPct);

  const categoryStats = useMemo(() => {
    return COMPETENCY_CATEGORIES.map((cat) => {
      const items = COMPETENCIES.filter((c) => c.category === cat);
      const done = items.filter((c) => completedIds.includes(c.id)).length;
      const remaining = items.length - done;
      const pct = items.length > 0 ? Math.round((done / items.length) * 100) : 0;
      return {
        name: cat,
        shortName: cat.split(" ")[0] + (cat.split(" ").length > 2 ? "..." : ` ${cat.split(" ")[1] ?? ""}`),
        total: items.length,
        done,
        remaining,
        pct,
        fill: CATEGORY_COLORS_HEX[cat] ?? "#6b7280",
      };
    });
  }, [completedIds]);

  const pieData = categoryStats.map((s) => ({
    name: s.shortName,
    value: s.done,
    fill: s.fill,
  })).filter((d) => d.value > 0);

  const remainingPie = categoryStats.map((s) => ({
    name: s.shortName,
    value: s.remaining,
    fill: s.fill,
  })).filter((d) => d.value > 0);

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[hsl(213,31%,15%)]">Progress Tracking</h1>
            <p className="text-muted-foreground mt-1 text-sm">
              Visual overview of your clinical placement readiness across all competency categories.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="gap-2 flex-shrink-0 print:hidden"
            onClick={() => window.print()}
            data-testid="button-print-progress"
          >
            <Printer className="w-4 h-4" />
            Print progress
          </Button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Overall Readiness", value: `${overallPct}%`, icon: <Target className="w-4 h-4 text-[hsl(211,100%,40%)]" />, bg: "bg-blue-50" },
            { label: "Completed", value: completed, icon: <Award className="w-4 h-4 text-green-600" />, bg: "bg-green-50" },
            { label: "Remaining", value: total - completed, icon: <TrendingUp className="w-4 h-4 text-amber-600" />, bg: "bg-amber-50" },
            { label: "Status", value: label, icon: null, bg: color.replace("text-", "text-").split(" ")[0] },
          ].map((s, i) => (
            <Card key={i} className="border-[hsl(214,20%,90%)]">
              <CardContent className="p-4">
                {s.icon && <div className={`inline-flex p-1.5 rounded-lg ${s.bg} mb-2`}>{s.icon}</div>}
                <div className={`font-bold ${typeof s.value === "string" && s.value.length > 5 ? "text-base" : "text-2xl"} text-[hsl(213,31%,15%)]`}>
                  {s.value}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Overall progress */}
        <Card className="border-[hsl(214,20%,90%)]">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">Overall Placement Readiness</CardTitle>
              <Badge className={`${color} border-0 font-semibold`}>{label}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 mb-3">
              <div className="flex-1">
                <Progress value={overallPct} className="h-4" />
              </div>
              <span className="text-2xl font-bold text-[hsl(211,100%,40%)] w-14 text-right" data-testid="text-progress-overall-pct">{overallPct}%</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {completed} of {total} competencies completed. {total - completed > 0 ? `${total - completed} remaining to achieve full placement readiness.` : "Congratulations — all competencies complete!"}
            </p>
          </CardContent>
        </Card>

        {/* Bar chart — category comparison */}
        <Card className="border-[hsl(214,20%,90%)]">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Completion by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryStats} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="shortName" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
                  <Tooltip formatter={(val) => [`${val}%`, "Completion"]} labelFormatter={(l) => `Category: ${l}`} />
                  <Bar dataKey="pct" radius={[4, 4, 0, 0]} name="Completion %">
                    {categoryStats.map((entry) => (
                      <Cell key={entry.name} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Detailed progress bars */}
        <Card className="border-[hsl(214,20%,90%)]">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Detailed Category Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {categoryStats.map((s) => (
              <div key={s.name} data-testid={`progress-category-${s.name.replace(/\s+/g, "-").toLowerCase()}`}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: s.fill }} />
                    <span className="text-sm font-medium text-[hsl(213,31%,15%)]">{s.name}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-muted-foreground">{s.done}/{s.total} completed</span>
                    <span className="font-bold" style={{ color: s.fill }}>{s.pct}%</span>
                  </div>
                </div>
                <div className="h-2.5 bg-[hsl(210,20%,94%)] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${s.pct}%`, backgroundColor: s.fill }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Pie chart — completed vs remaining */}
        <div className="grid sm:grid-cols-2 gap-4">
          <Card className="border-[hsl(214,20%,90%)]">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">Completed by Category</CardTitle>
            </CardHeader>
            <CardContent>
              {completed === 0 ? (
                <div className="h-44 flex items-center justify-center text-sm text-muted-foreground">
                  Complete competencies to see this chart.
                </div>
              ) : (
                <div className="h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={CustomLabel}
                        outerRadius={70}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={index} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Legend iconSize={10} wrapperStyle={{ fontSize: 11 }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-[hsl(214,20%,90%)]">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">Remaining by Category</CardTitle>
            </CardHeader>
            <CardContent>
              {total - completed === 0 ? (
                <div className="h-44 flex items-center justify-center text-sm text-green-600 font-medium">
                  All competencies complete!
                </div>
              ) : (
                <div className="h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={remainingPie}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={CustomLabel}
                        outerRadius={70}
                        dataKey="value"
                      >
                        {remainingPie.map((entry, index) => (
                          <Cell key={index} fill={entry.fill} opacity={0.5} />
                        ))}
                      </Pie>
                      <Legend iconSize={10} wrapperStyle={{ fontSize: 11 }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
