import { useState, useMemo } from "react";
import { CheckCircle2, XCircle, Trophy, RotateCcw } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import AppLayout from "@/components/app-layout";
import { useAuth } from "@/lib/auth-context";
import { getBestScenarioScore, saveBestScenarioScore } from "@/lib/storage";

interface Scenario {
  id: number;
  title: string;
  situation: string;
  options: { label: string; text: string }[];
  correct: string;
  explanation: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: 1,
    title: "Rising NEWS2 Score",
    situation:
      "You are on a ward and notice a patient's NEWS2 score has increased from 2 to 5 since the last observation. What is your immediate action?",
    options: [
      { label: "A", text: "Continue your current task and mention it to someone at the end of your shift." },
      { label: "B", text: "Immediately inform the nurse in charge and document the change in the patient notes." },
      { label: "C", text: "Wait for the next scheduled observation in two hours to see if it improves." },
      { label: "D", text: "Ask the patient if they feel unwell and reassure them." },
    ],
    correct: "B",
    explanation:
      "A NEWS2 score of 5 or above indicates a medium to high risk of clinical deterioration. NHS NEWS2 protocol requires immediate escalation to the nurse in charge and urgent clinical review. Delaying action when a patient is deteriorating is a patient safety risk.",
  },
  {
    id: 2,
    title: "Patient Confidentiality Request",
    situation:
      "A patient asks you to keep information about their diagnosis completely private from their family members who are visiting. What do you do?",
    options: [
      { label: "A", text: "Tell the family anyway because you believe they have a right to know about their relative's condition." },
      { label: "B", text: "Respect the patient's wishes and maintain confidentiality in line with NMC Code requirements." },
      { label: "C", text: "Ask your supervisor to handle the conversation with the family." },
      { label: "D", text: "Tell the family quietly when the patient is asleep." },
    ],
    correct: "B",
    explanation:
      "Under the NMC Code all patients have the right to confidentiality. Information about a patient's diagnosis or treatment must not be shared with anyone including family members without the patient's explicit consent. This is both a legal and professional requirement.",
  },
  {
    id: 3,
    title: "Medication Safety Check",
    situation:
      "You are about to administer medication and you notice the patient's name on the medication label does not match the name on their wristband. What do you do?",
    options: [
      { label: "A", text: "Administer it anyway as it is probably just a clerical or spelling error." },
      { label: "B", text: "Ask the patient to verbally confirm their name before proceeding." },
      { label: "C", text: "Stop immediately, do not administer the medication, and report the discrepancy to the supervising nurse straight away." },
      { label: "D", text: "Check the medication chart and if it matches proceed with administration." },
    ],
    correct: "C",
    explanation:
      "This is a critical medication safety situation. The five rights of medication administration require the right patient, right drug, right dose, right route and right time. Any mismatch in patient identification means you must stop immediately and escalate. Never administer medication when there is any doubt about patient identity.",
  },
  {
    id: 4,
    title: "SBAR Handover",
    situation:
      "You are giving a clinical handover using the SBAR framework. A colleague asks what the letter A stands for. What is the correct answer?",
    options: [
      { label: "A", text: "Action." },
      { label: "B", text: "Assessment." },
      { label: "C", text: "Acknowledgement." },
      { label: "D", text: "Administration." },
    ],
    correct: "B",
    explanation:
      "SBAR stands for Situation Background Assessment Recommendation. The Assessment component refers to your professional evaluation of the patient's current condition, what you think is happening clinically and how serious you believe it to be. SBAR is an NHS-endorsed structured communication tool designed to improve the clarity and safety of clinical handovers.",
  },
  {
    id: 5,
    title: "Aggressive Patient",
    situation:
      "A patient becomes verbally aggressive and begins shouting at you on the ward. What is the most appropriate immediate response?",
    options: [
      { label: "A", text: "Respond firmly and tell the patient their behaviour is completely unacceptable." },
      { label: "B", text: "Remain calm, take a step back to create distance, ensure your own safety and immediately alert the nurse in charge." },
      { label: "C", text: "Leave the ward immediately and complete an incident report at the end of your shift." },
      { label: "D", text: "Ask another patient nearby to help de-escalate the situation." },
    ],
    correct: "B",
    explanation:
      "Your personal safety is the first priority. De-escalation training emphasises remaining calm, avoiding confrontation and creating physical distance. You must alert the nurse in charge immediately. Leaving without informing anyone or involving other patients are both unsafe responses.",
  },
  {
    id: 6,
    title: "Raising a Concern",
    situation:
      "You observe a colleague administering what you believe is an incorrect dose of medication to a patient. What should you do?",
    options: [
      { label: "A", text: "Say nothing to avoid causing conflict or damaging your relationship with the colleague." },
      { label: "B", text: "Immediately raise your concern with your supervisor or mentor and document what you observed." },
      { label: "C", text: "Tell the patient what you saw so they can decide what to do." },
      { label: "D", text: "Wait to see if there are any adverse effects on the patient before saying anything." },
    ],
    correct: "B",
    explanation:
      "The NMC Code places a professional duty on all nurses and student nurses to raise concerns immediately when patient safety may be at risk. Staying silent when you witness a potential medication error puts the patient in danger and breaches your professional obligations. Raising concerns is not optional.",
  },
  {
    id: 7,
    title: "Informed Consent",
    situation:
      "A doctor wants to proceed with a clinical procedure but the patient has not given informed consent and appears uncertain about what is happening. What is your responsibility?",
    options: [
      { label: "A", text: "Support the doctor because they have more clinical authority and experience than you." },
      { label: "B", text: "Say nothing but write your concern in your personal diary after your shift." },
      { label: "C", text: "Politely raise your concern with the doctor directly and if unresolved escalate immediately to your supervisor." },
      { label: "D", text: "Proceed as instructed since the doctor has clinical responsibility." },
    ],
    correct: "C",
    explanation:
      "Informed consent is a fundamental legal and ethical requirement. No procedure can be performed without the patient's understanding and agreement. As a student you have a duty to advocate for your patient and raise concerns about consent regardless of seniority. If unresolved this must be escalated immediately.",
  },
  {
    id: 8,
    title: "Pressure Ulcer Prevention",
    situation:
      "You notice a patient has been in the same position for over three hours and you can see redness developing over a bony prominence on their heel. What do you do?",
    options: [
      { label: "A", text: "Document the redness in the patient notes and continue with your other tasks." },
      { label: "B", text: "Immediately reposition the patient, inform the nurse in charge and complete a full skin assessment using a recognised tool." },
      { label: "C", text: "Wait until the next scheduled two-hourly pressure area check before taking any action." },
      { label: "D", text: "Apply a barrier cream to the reddened area and monitor it yourself." },
    ],
    correct: "B",
    explanation:
      "Redness over a bony prominence is a Category 1 pressure ulcer and requires immediate action. The Waterlow or Braden pressure ulcer risk assessment tools should be used. Repositioning must happen immediately and the nurse in charge must be informed. Pressure ulcer prevention is a core patient safety and quality indicator across the NHS.",
  },
  {
    id: 9,
    title: "Working Within Competence",
    situation:
      "A senior nurse asks you to perform a clinical procedure that you have not been trained or signed off to perform. What is the correct response?",
    options: [
      { label: "A", text: "Attempt the procedure as it looks straightforward and you have seen it done before." },
      { label: "B", text: "Ask the nurse to stand nearby and guide you through it step by step." },
      { label: "C", text: "Politely but clearly decline, explain you have not been trained or signed off for this task and ask for supervised training first." },
      { label: "D", text: "Perform the procedure quickly and inform your supervisor at the end of the day." },
    ],
    correct: "C",
    explanation:
      "Both the NMC Code and HCPC Standards of Proficiency require that students and registrants only perform tasks within their current level of competence and scope of practice. Performing an untrained task regardless of the seniority of the request puts patients at serious risk and constitutes a breach of professional standards.",
  },
  {
    id: 10,
    title: "Safeguarding Disclosure",
    situation:
      "During a routine conversation a patient discloses to you that they have been having thoughts of harming themselves. What is your immediate action?",
    options: [
      { label: "A", text: "Tell the patient everything will be fine, try to change the subject and lift their mood." },
      { label: "B", text: "Stay with the patient, listen without judgement, take the disclosure seriously and immediately inform the supervising qualified nurse." },
      { label: "C", text: "Document the disclosure carefully and bring it up at the team handover at the end of your shift." },
      { label: "D", text: "Advise the patient to speak to their own GP after they are discharged from the ward." },
    ],
    correct: "B",
    explanation:
      "Any disclosure of thoughts of self-harm is a safeguarding and patient safety emergency. You must not leave the patient alone and must escalate immediately to a qualified member of staff. Delaying action in a safeguarding situation can have life-threatening consequences. This is covered in your mandatory safeguarding training and the NMC Code.",
  },
];

function getScoreMessage(score: number): { message: string; color: string; bg: string; icon: string } {
  if (score === 10) return {
    message: "Outstanding — you are showing excellent clinical reasoning and are well prepared for placement.",
    color: "text-green-700", bg: "bg-green-50 border-green-200", icon: "🏆",
  };
  if (score >= 7) return {
    message: "Strong performance — you are demonstrating good clinical judgment.",
    color: "text-emerald-700", bg: "bg-emerald-50 border-emerald-200", icon: "💪",
  };
  if (score >= 4) return {
    message: "Good effort — you are developing your clinical reasoning skills.",
    color: "text-blue-700", bg: "bg-blue-50 border-blue-200", icon: "👍",
  };
  return {
    message: "Keep practising — review your competency notes and try the scenarios again.",
    color: "text-amber-700", bg: "bg-amber-50 border-amber-200", icon: "📚",
  };
}

export default function Scenarios() {
  const { user } = useAuth();
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const storedBest = useMemo(() => {
    if (!user) return null;
    return getBestScenarioScore(user.id);
  }, [user]);
  const [displayBest, setDisplayBest] = useState<number | null>(storedBest);

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === SCENARIOS.length;

  const score = useMemo(() =>
    SCENARIOS.reduce((acc, s) => acc + (answers[s.id] === s.correct ? 1 : 0), 0),
    [answers]
  );

  // Save best when all answered
  useMemo(() => {
    if (allAnswered && user) {
      const best = saveBestScenarioScore(user.id, score);
      setDisplayBest(best);
    }
  }, [allAnswered, score, user]);

  function selectAnswer(scenarioId: number, label: string) {
    if (answers[scenarioId] !== undefined) return; // lock after first answer
    setAnswers((prev) => ({ ...prev, [scenarioId]: label }));
  }

  function handleReset() {
    setAnswers({});
  }

  const scoreResult = allAnswered ? getScoreMessage(score) : null;

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-[hsl(213,31%,15%)]">Clinical Scenarios</h1>
            <p className="text-muted-foreground mt-1 text-sm">
              Practise your clinical reasoning with real placement situations.
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            {displayBest !== null && (
              <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                <Trophy className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span className="text-xs font-semibold text-amber-700">Best: {displayBest}/10</span>
              </div>
            )}
            {answeredCount > 0 && (
              <Button variant="outline" size="sm" className="gap-2" onClick={handleReset} data-testid="button-reset-scenarios">
                <RotateCcw className="w-3.5 h-3.5" />
                Start over
              </Button>
            )}
          </div>
        </div>

        {/* Running score tracker */}
        <div className="bg-white border border-[hsl(214,20%,90%)] rounded-xl px-5 py-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-[hsl(213,31%,15%)]">
              {allAnswered ? "All questions answered" : `${answeredCount} of ${SCENARIOS.length} answered`}
            </span>
            <span className="text-sm font-bold text-[hsl(211,100%,40%)]" data-testid="text-running-score">
              Score: {score} / {answeredCount}
            </span>
          </div>
          <Progress value={(answeredCount / SCENARIOS.length) * 100} className="h-2" />
          {!allAnswered && (
            <p className="text-xs text-muted-foreground mt-2">
              Answer each question — your score updates immediately after each selection.
            </p>
          )}
        </div>

        {/* Scenario cards */}
        <div className="space-y-5">
          {SCENARIOS.map((scenario, idx) => {
            const selected = answers[scenario.id];
            const isAnswered = selected !== undefined;
            const isCorrect = selected === scenario.correct;

            return (
              <Card
                key={scenario.id}
                className={`border transition-all ${
                  isAnswered && isCorrect
                    ? "border-green-200"
                    : isAnswered && !isCorrect
                    ? "border-red-200"
                    : "border-[hsl(214,20%,90%)]"
                }`}
                data-testid={`scenario-card-${scenario.id}`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start gap-3">
                    <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold mt-0.5 ${
                      isAnswered && isCorrect ? "bg-green-500 text-white" :
                      isAnswered && !isCorrect ? "bg-red-500 text-white" :
                      "bg-[hsl(211,100%,40%)] text-white"
                    }`}>
                      {isAnswered ? (isCorrect ? "✓" : "✗") : idx + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold text-[hsl(211,100%,40%)] uppercase tracking-wide mb-1">
                        Scenario {idx + 1} — {scenario.title}
                      </div>
                      <CardTitle className="text-sm font-semibold text-[hsl(213,31%,15%)] leading-relaxed font-normal">
                        {scenario.situation}
                      </CardTitle>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-2">
                  {/* Options */}
                  {scenario.options.map((opt) => {
                    const isSelected = selected === opt.label;
                    const isThisCorrect = opt.label === scenario.correct;

                    let optClass = "border-[hsl(214,20%,88%)] bg-white hover:border-[hsl(211,100%,40%)] hover:bg-blue-50/40 cursor-pointer";
                    if (isAnswered) {
                      if (isThisCorrect) {
                        optClass = "border-green-400 bg-green-50 cursor-default";
                      } else if (isSelected) {
                        optClass = "border-red-400 bg-red-50 cursor-default";
                      } else {
                        optClass = "border-[hsl(214,20%,88%)] bg-[hsl(210,20%,98%)] cursor-default opacity-50";
                      }
                    } else if (isSelected) {
                      optClass = "border-[hsl(211,100%,40%)] bg-blue-50 cursor-pointer";
                    }

                    return (
                      <button
                        key={opt.label}
                        onClick={() => selectAnswer(scenario.id, opt.label)}
                        disabled={isAnswered}
                        className={`w-full flex items-start gap-3 text-left px-3 py-2.5 rounded-lg border transition-all text-sm ${optClass}`}
                        data-testid={`scenario-${scenario.id}-option-${opt.label}`}
                      >
                        <span className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold mt-0.5 ${
                          isAnswered && isThisCorrect
                            ? "bg-green-500 border-green-500 text-white"
                            : isAnswered && isSelected && !isThisCorrect
                            ? "bg-red-500 border-red-500 text-white"
                            : isSelected
                            ? "bg-[hsl(211,100%,40%)] border-[hsl(211,100%,40%)] text-white"
                            : "border-muted-foreground/25 text-muted-foreground"
                        }`}>
                          {opt.label}
                        </span>
                        <span className={`flex-1 ${
                          isAnswered && isThisCorrect ? "text-green-800 font-medium" :
                          isAnswered && isSelected && !isThisCorrect ? "text-red-700" :
                          "text-[hsl(213,31%,20%)]"
                        }`}>
                          {opt.text}
                        </span>
                        {isAnswered && isThisCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                        )}
                        {isAnswered && isSelected && !isThisCorrect && (
                          <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}

                  {/* Explanation — shown immediately after answering */}
                  {isAnswered && (
                    <div
                      className={`mt-1 rounded-lg px-4 py-3 border text-xs leading-relaxed ${
                        isCorrect
                          ? "bg-green-50 border-green-200 text-green-800"
                          : "bg-red-50 border-red-200 text-red-800"
                      }`}
                      data-testid={`scenario-${scenario.id}-explanation`}
                    >
                      <span className="font-semibold">
                        {isCorrect ? "Correct. " : `Incorrect — the correct answer is ${scenario.correct}. `}
                      </span>
                      {scenario.explanation}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Final results summary */}
        {allAnswered && scoreResult && (
          <Card className={`border-2 ${scoreResult.bg}`} data-testid="results-summary">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-4xl">{scoreResult.icon}</span>
                  <div>
                    <div className="text-4xl font-bold text-[hsl(213,31%,15%)]">
                      {score}
                      <span className="text-xl text-muted-foreground font-normal"> / 10</span>
                    </div>
                    <div className={`text-sm font-semibold mt-1 ${scoreResult.color}`}>
                      {scoreResult.message}
                    </div>
                  </div>
                </div>
                <div className="sm:ml-auto flex flex-col items-end gap-2">
                  {displayBest !== null && score >= displayBest && score === (storedBest ?? -1 + 1) && (
                    <Badge className="bg-amber-100 text-amber-700 border-0 font-semibold">
                      New personal best!
                    </Badge>
                  )}
                  <Button variant="outline" size="sm" className="gap-2" onClick={handleReset}>
                    <RotateCcw className="w-3.5 h-3.5" />
                    Try again
                  </Button>
                </div>
              </div>
              <div className="mt-4 h-2.5 bg-white/60 rounded-full overflow-hidden border border-white">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    score === 10 ? "bg-green-500" : score >= 7 ? "bg-emerald-500" : score >= 4 ? "bg-[hsl(211,100%,40%)]" : "bg-amber-500"
                  }`}
                  style={{ width: `${(score / 10) * 100}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {score} correct · {10 - score} incorrect
                {displayBest !== null && ` · Personal best: ${displayBest}/10`}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  );
}
