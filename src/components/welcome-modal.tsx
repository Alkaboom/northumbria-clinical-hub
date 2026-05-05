import { useState, useEffect } from "react";
import { Heart, CheckSquare, BookOpen, BookMarked, LayoutDashboard, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { hasBeenWelcomed, markWelcomed } from "@/lib/storage";

export default function WelcomeModal() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (user && !hasBeenWelcomed(user.id)) {
      setOpen(true);
    }
  }, [user]);

  function dismiss() {
    if (user) markWelcomed(user.id);
    setOpen(false);
  }

  if (!open) return null;

  const firstName = user?.name?.split(" ")[0] ?? "there";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-[hsl(211,100%,40%)] to-[hsl(211,90%,32%)] px-6 py-6 text-white text-center">
          <div className="mx-auto bg-white/20 rounded-full p-3 w-14 h-14 flex items-center justify-center mb-3">
            <Heart className="w-7 h-7 text-white" fill="currentColor" />
          </div>
          <h2 className="text-xl font-bold">Welcome to Northumbria Clinical Hub, {firstName}!</h2>
          <p className="text-blue-100 text-sm mt-1">Your NHS placement preparation platform. Here&apos;s a quick overview.</p>
        </div>

        {/* Sections */}
        <div className="px-6 py-5 space-y-3">
          {[
            {
              icon: <LayoutDashboard className="w-4 h-4" />,
              title: "Dashboard",
              desc: "Your home screen — shows your overall readiness percentage, a progress bar for each skill category, and quick links to all sections.",
              color: "bg-blue-50 text-[hsl(211,100%,40%)]",
            },
            {
              icon: <CheckSquare className="w-4 h-4" />,
              title: "Competencies",
              desc: "32 NHS-aligned clinical competencies across 5 categories. Tick each one off as you demonstrate it, and add a personal note with the date or context.",
              color: "bg-purple-50 text-purple-600",
            },
            {
              icon: <BookOpen className="w-4 h-4" />,
              title: "Resources",
              desc: "16 curated NHS and university resources — guidelines, frameworks, e-learning links, and professional standards — organised by topic.",
              color: "bg-green-50 text-green-600",
            },
            {
              icon: <BookMarked className="w-4 h-4" />,
              title: "Glossary",
              desc: "25+ clinical terms with clear definitions. Use the search bar to find terms quickly during or before your placement.",
              color: "bg-amber-50 text-amber-600",
            },
          ].map((s) => (
            <div key={s.title} className="flex items-start gap-3">
              <div className={`${s.color} rounded-lg p-2 flex-shrink-0 mt-0.5`}>{s.icon}</div>
              <div>
                <div className="font-semibold text-sm text-[hsl(213,31%,15%)]">{s.title}</div>
                <div className="text-xs text-muted-foreground leading-relaxed mt-0.5">{s.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 pb-6">
          <p className="text-xs text-muted-foreground text-center mb-4">
            Your progress saves automatically to this device. You can return anytime and pick up where you left off.
          </p>
          <Button
            className="w-full gap-2 font-semibold"
            size="lg"
            onClick={dismiss}
            data-testid="button-welcome-get-started"
          >
            Get Started
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
