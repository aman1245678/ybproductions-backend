export interface CompatibilityQuestion {
  id: number;
  text: string;
  reverse?: boolean;
}

export interface CompatibilityDimension {
  key: string;
  code: string;
  title: string;
  shortTitle: string;
  weight: number; // sums to 100
  questions: CompatibilityQuestion[];
}

export const QUESTIONNAIRE_VERSION = "v1.0";

export const RESPONSE_OPTIONS = [
  { value: 4, label: "Strongly Agree" },
  { value: 3, label: "Agree" },
  { value: 2, label: "Disagree" },
  { value: 1, label: "Strongly Disagree" },
] as const;

export const COMPATIBILITY_DIMENSIONS: CompatibilityDimension[] = [
  {
    key: "emotional_maturity",
    code: "Section A",
    title: "Emotional maturity & self-awareness",
    shortTitle: "Emotional maturity",
    weight: 15,
    questions: [
      { id: 1, text: "I can acknowledge my mistakes without feeling that my ego has been hurt." },
      { id: 2, text: "I can accept criticism from my partner without becoming defensive." },
      { id: 3, text: "I believe marriage requires adjustments from both partners, not just one." },
      { id: 4, text: "I expect my partner to understand my feelings even when I do not communicate them clearly.", reverse: true },
      { id: 5, text: "I am comfortable discussing my insecurities and emotional needs with my partner." },
    ],
  },
  {
    key: "communication",
    code: "Section B",
    title: "Communication & conflict resolution",
    shortTitle: "Communication",
    weight: 15,
    questions: [
      { id: 6, text: "I prefer discussing disagreements rather than allowing them to build up." },
      { id: 7, text: "I can disagree with someone without becoming disrespectful." },
      { id: 8, text: "I believe silent treatment is an acceptable way of expressing displeasure.", reverse: true },
      { id: 9, text: "I am willing to listen to my partner's perspective even when I disagree." },
      { id: 10, text: "I believe important decisions should be discussed before being finalised." },
    ],
  },
  {
    key: "family_values",
    code: "Section C",
    title: "Family values & expectations",
    shortTitle: "Family values",
    weight: 10,
    questions: [
      { id: 11, text: "I believe my spouse should maintain a healthy relationship with both families." },
      { id: 12, text: "I am comfortable with my spouse having independent opinions that differ from my family's." },
      { id: 13, text: "I believe parents should have the final say in major decisions concerning a married couple.", reverse: true },
      { id: 14, text: "I am willing to share responsibilities towards ageing parents, depending on our circumstances." },
      { id: 15, text: "I believe boundaries between a couple and their extended families are important." },
    ],
  },
  {
    key: "financial_outlook",
    code: "Section D",
    title: "Financial outlook",
    shortTitle: "Financial outlook",
    weight: 10,
    questions: [
      { id: 16, text: "I believe both partners should be transparent about their financial circumstances before marriage." },
      { id: 17, text: "I am comfortable discussing savings, debts, investments and financial responsibilities." },
      { id: 18, text: "I believe the higher-earning partner should have greater control over household finances.", reverse: true },
      { id: 19, text: "I believe financial planning should be a joint responsibility." },
      { id: 20, text: "I am willing to adjust my lifestyle to meet mutually agreed financial goals." },
    ],
  },
  {
    key: "career_lifestyle",
    code: "Section E",
    title: "Career & lifestyle preferences",
    shortTitle: "Career & lifestyle",
    weight: 10,
    questions: [
      { id: 21, text: "I would support my spouse's professional ambitions even if they require adjustments in our routine." },
      { id: 22, text: "I am comfortable if my spouse earns more than I do." },
      { id: 23, text: "I believe one partner should give up career ambitions whenever family responsibilities demand it.", reverse: true },
      { id: 24, text: "I am open to relocating if it benefits our shared future." },
      { id: 25, text: "I believe both partners should have some independent time, interests and friendships." },
    ],
  },
  {
    key: "trust_honesty",
    code: "Section F",
    title: "Trust, honesty & transparency",
    shortTitle: "Trust & transparency",
    weight: 10,
    questions: [
      { id: 26, text: "I believe honesty is more important than presenting an impressive image before marriage." },
      { id: 27, text: "I would disclose important matters about my past that could materially affect our married life." },
      { id: 28, text: "I believe checking my partner's phone without permission is acceptable if I suspect something.", reverse: true },
      { id: 29, text: "I believe trust should be built through consistent actions rather than promises." },
      { id: 30, text: "I can respect my partner's need for personal privacy." },
    ],
  },
  {
    key: "commitment_readiness",
    code: "Section G",
    title: "Marriage & commitment readiness",
    shortTitle: "Commitment readiness",
    weight: 10,
    questions: [
      { id: 31, text: "I am entering matrimony because I genuinely want a life partner, rather than simply because of family or social pressure." },
      { id: 32, text: "I understand that marriage involves responsibilities beyond companionship and romance." },
      { id: 33, text: "I am prepared to work through difficult phases rather than immediately consider separation." },
      { id: 34, text: "I believe marriage will automatically resolve feelings of loneliness or personal dissatisfaction.", reverse: true },
      { id: 35, text: "I have reasonably clear expectations about the kind of married life I want." },
    ],
  },
  {
    key: "gender_roles",
    code: "Section H",
    title: "Gender roles & shared responsibilities",
    shortTitle: "Shared responsibilities",
    weight: 10,
    questions: [
      { id: 36, text: "I believe household responsibilities should be shared according to mutual understanding and circumstances." },
      { id: 37, text: "I believe both partners should have an equal voice in major family decisions." },
      { id: 38, text: "I believe certain household responsibilities are exclusively meant for men or women.", reverse: true },
      { id: 39, text: "I am comfortable if my spouse takes the lead in areas where they have greater knowledge or experience." },
      { id: 40, text: "I believe respect should not depend on who earns more or who manages the household." },
    ],
  },
  {
    key: "social_outlook",
    code: "Section I",
    title: "Social outlook & adaptability",
    shortTitle: "Social adaptability",
    weight: 5,
    questions: [
      { id: 41, text: "I can respect opinions and lifestyles different from my own." },
      { id: 42, text: "I am comfortable with my spouse maintaining friendships of their own." },
      { id: 43, text: "I believe a married couple must always agree on social, cultural and lifestyle choices.", reverse: true },
      { id: 44, text: "I am willing to adapt to reasonable changes in lifestyle after marriage." },
      { id: 45, text: "I can accept that my partner may have interests and hobbies different from mine." },
    ],
  },
  {
    key: "affection_companionship",
    code: "Section J",
    title: "Affection, companionship & intimacy expectations",
    shortTitle: "Affection & companionship",
    weight: 5,
    questions: [
      { id: 46, text: "I believe emotional closeness is as important as physical attraction." },
      { id: 47, text: "I am comfortable expressing affection and appreciation to my partner." },
      { id: 48, text: "I believe physical intimacy should be based on mutual willingness and consent." },
      { id: 49, text: "I believe companionship and spending quality time together should remain a priority after marriage." },
      { id: 50, text: "I am comfortable discussing expectations about affection and intimacy respectfully before marriage." },
    ],
  },
];

export interface DimensionScoreResult {
  key: string;
  title: string;
  shortTitle: string;
  weight: number;
  rawScore: number; // 5..20
  percentage: number; // 0..100
  weightedPoints: number; // (raw / 20) * weight
  bandLabel: "Strong" | "Positive" | "Developing" | "Reflective";
}

export interface CompatibilityResult {
  version: string;
  completedAt: string;
  overallScore: number; // 0..100 rounded to 2 decimals
  interpretation: string;
  dimensions: DimensionScoreResult[];
  visibility: "private" | "overall" | "detailed";
}

export function getScoreInterpretation(score: number): string {
  if (score >= 85) return "Strong relationship readiness indicators";
  if (score >= 70) return "Positive relationship readiness indicators";
  if (score >= 55) return "Developing relationship awareness";
  if (score >= 40) return "Areas worth reflecting upon";
  return "Further self-reflection recommended";
}

export function computeCompatibilityResult(
  answers: Record<number, number>,
  visibility: "private" | "overall" | "detailed" = "private"
): CompatibilityResult {
  const dimensions: DimensionScoreResult[] = COMPATIBILITY_DIMENSIONS.map((dim) => {
    let raw = 0;
    for (const q of dim.questions) {
      const selected = answers[q.id] ?? 3; // 1..4
      const itemPoints = q.reverse ? 5 - selected : selected;
      raw += itemPoints;
    }
    const percentage = Math.round((raw / 20) * 100);
    const weightedPoints = Number(((raw / 20) * dim.weight).toFixed(2));
    const bandLabel: DimensionScoreResult["bandLabel"] =
      percentage >= 85
        ? "Strong"
        : percentage >= 70
        ? "Positive"
        : percentage >= 55
        ? "Developing"
        : "Reflective";

    return {
      key: dim.key,
      title: dim.title,
      shortTitle: dim.shortTitle,
      weight: dim.weight,
      rawScore: raw,
      percentage,
      weightedPoints,
      bandLabel,
    };
  });

  const overallScore = Number(
    dimensions.reduce((sum, d) => sum + d.weightedPoints, 0).toFixed(2)
  );

  return {
    version: QUESTIONNAIRE_VERSION,
    completedAt: new Date().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
    overallScore,
    interpretation: getScoreInterpretation(overallScore),
    dimensions,
    visibility,
  };
}
