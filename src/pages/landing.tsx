import { Link } from "wouter";
import { Activity, BookOpen, CheckSquare, GraduationCap, Heart, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-[hsl(211,100%,40%)] text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 rounded-lg p-2">
              <Heart className="w-6 h-6 text-white" fill="currentColor" />
            </div>
            <div>
              <span className="font-bold text-xl tracking-tight">Northumbria Clinical Hub</span>
              <p className="text-blue-100 text-xs">NHS Clinical Placement Preparation</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="outline" className="border-white/40 text-white hover:bg-white/10 bg-transparent" data-testid="button-login-header">
                Sign In
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-white text-[hsl(211,100%,40%)] hover:bg-blue-50 font-semibold" data-testid="button-register-header">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-[hsl(211,100%,40%)] via-[hsl(211,90%,35%)] to-[hsl(213,45%,18%)] text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur rounded-full px-4 py-1.5 mb-6 text-sm font-medium">
            <GraduationCap className="w-4 h-4" />
            Northumbria University — Health &amp; Life Sciences
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
            Your NHS Placement<br />
            <span className="text-blue-200">Preparation Platform</span>
          </h1>
          <p className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto mb-10 leading-relaxed">
            Track your clinical competencies, access NHS-aligned resources, and arrive placement-ready with confidence. Built for health and life science students at Northumbria University.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="bg-white text-[hsl(211,100%,40%)] hover:bg-blue-50 font-semibold text-base px-8 w-full sm:w-auto" data-testid="button-get-started-hero">
                Start Your Preparation
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 bg-transparent text-base px-8 w-full sm:w-auto" data-testid="button-login-hero">
                Sign In to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-[hsl(213,45%,18%)] text-white py-6 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            { value: "32", label: "Clinical Competencies" },
            { value: "16", label: "NHS Resources" },
            { value: "25+", label: "Glossary Terms" },
            { value: "5", label: "Skill Categories" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl font-bold text-blue-200">{stat.value}</div>
              <div className="text-xs text-blue-300 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-[hsl(210,20%,98%)]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-[hsl(213,31%,15%)] mb-3">Everything You Need for Placement</h2>
            <p className="text-[hsl(213,20%,45%)] max-w-xl mx-auto">Structured tools aligned to NHS and Northumbria University placement requirements.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <CheckSquare className="w-6 h-6" />,
                title: "Competency Checklist",
                desc: "Track 32 clinical competencies across 5 NHS-aligned categories. Mark your progress and see completion per category.",
                color: "text-[hsl(211,100%,40%)] bg-blue-50",
              },
              {
                icon: <Activity className="w-6 h-6" />,
                title: "Progress Dashboard",
                desc: "Visual readiness percentage, progress bars by category, and at-a-glance summary of where you stand before placement.",
                color: "text-green-600 bg-green-50",
              },
              {
                icon: <BookOpen className="w-6 h-6" />,
                title: "Resource Library",
                desc: "16 curated NHS and university resources organised by topic — guidelines, frameworks, e-learning, and professional standards.",
                color: "text-purple-600 bg-purple-50",
              },
              {
                icon: <Heart className="w-6 h-6" />,
                title: "Clinical Glossary",
                desc: "25+ clinical terms with clear, student-focused definitions covering assessment, pharmacology, communication, and more.",
                color: "text-red-500 bg-red-50",
              },
              {
                icon: <Shield className="w-6 h-6" />,
                title: "Professional Standards",
                desc: "NMC Code, HCPC Standards, NHS Constitution, and Equality Act guidance all in one place for quick reference.",
                color: "text-amber-600 bg-amber-50",
              },
              {
                icon: <Users className="w-6 h-6" />,
                title: "Personal Account",
                desc: "Your progress is saved securely between sessions. Pick up exactly where you left off, every time you return.",
                color: "text-teal-600 bg-teal-50",
              },
            ].map((f) => (
              <div key={f.title} className="bg-white rounded-xl border border-[hsl(214,20%,90%)] p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className={`inline-flex p-3 rounded-lg mb-4 ${f.color}`}>{f.icon}</div>
                <h3 className="font-semibold text-[hsl(213,31%,15%)] mb-2">{f.title}</h3>
                <p className="text-sm text-[hsl(213,20%,45%)] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-[hsl(211,100%,40%)] text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Ready to Begin?</h2>
          <p className="text-blue-100 mb-8 text-lg">Create your free account and start tracking your clinical competencies today.</p>
          <Link href="/register">
            <Button size="lg" className="bg-white text-[hsl(211,100%,40%)] hover:bg-blue-50 font-bold text-base px-10" data-testid="button-cta-register">
              Create Your Account
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[hsl(213,45%,18%)] text-blue-200 py-8 px-4 text-center text-sm">
        <p className="font-medium text-white mb-1">Northumbria Clinical Hub</p>
        <p>Developed to support Health &amp; Life Sciences students at Northumbria University preparing for NHS clinical placement.</p>
        <p className="mt-2 text-blue-300 text-xs">For academic use only. Always follow your placement trust&apos;s policies and procedures.</p>
      </footer>
    </div>
  );
}
