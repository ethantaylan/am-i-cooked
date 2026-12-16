export type Locale = "en" | "fr";
export const limit = 500;
export const examples = {
  en: ["I joined a meeting on mute and talked for two minutes.", "I sent an apology to the wrong group chat.", "I missed the deadline and accidentally emailed the draft to everyone."],
  fr: ["J’ai parlé deux minutes en réunion avec le micro coupé.", "J’ai envoyé mes excuses dans le mauvais groupe.", "J’ai raté la deadline et envoyé par erreur le brouillon à tout le monde."],
};
const signals = [
  [/deadline|missed|retard|oubli|raté|late/iu, 18],
  [/wrong|mauvais|accident|mistake|erreur|trompé/iu, 14],
  [/boss|manager|prof|patron|client/iu, 13],
  [/everyone|tout le monde|public|group|groupe/iu, 14],
  [/apolog|excuse|désolé|sorry/iu, 6],
  [/fixed|corrigé|resolved|résolu|repaired|réparé/iu, -15],
] as const;
export type Tier = "safe" | "warm" | "crispy" | "charred";
export function judgeLocally(raw: string): { score: number; tier: Tier } {
  const clean = raw.normalize("NFC").trim().toLowerCase().replace(/\s+/gu, " ").slice(0, limit);
  const score = Math.max(0, Math.min(100, 19 + signals.reduce((sum, [pattern, weight]) => sum + (pattern.test(clean) ? weight : 0), 0)));
  const tier = score < 25 ? "safe" : score < 45 ? "warm" : score < 66 ? "crispy" : "charred";
  return { score, tier };
}
