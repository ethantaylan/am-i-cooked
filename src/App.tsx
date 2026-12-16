import { useEffect, useRef, useState } from "react";
import { ArrowDown, Copy, Flame, RotateCcw, Settings } from "lucide-react";
import { SettingsModal } from "./components/SettingsModal";
import { useApp } from "./contexts/AppContext";
import { examples, judgeLocally, limit } from "./kitchen";
import "./kitchen.css";

const words = {
  en: {
    title: "How cooked are you?", intro: "Drop the story. We’ll tell you how hot the kitchen is.",
    label: "What happened?", placeholder: "So I accidentally replied all to…", examples: "Need a starter?",
    judge: "Get my verdict", privacy: "Just for laughs. Your story stays in this browser.", meter: "Heat level",
    copy: "Copy verdict", done: "Copied!", manual: "Copy this verdict:", reset: "Start over",
    idle: "The kitchen’s waiting", idleText: "Tell us what happened to get your heat score and a recovery move.",
    safe: ["Still raw", "The kitchen is calm. Take a breath before you overthink it.", "If it needs fixing, one small honest correction is probably enough."],
    warm: ["Lightly toasted", "A little awkward, but this is very survivable.", "Own the mix-up in one line and keep it moving."],
    crispy: ["Extra crispy", "That one might get a callback in the group chat.", "Correct what you can now. The explanation can wait until you’re calm."],
    charred: ["Fully cooked", "The smoke alarm has entered the chat.", "Stop the chain reaction. Tell the person affected what happened and what you’ll do next."],
  },
  fr: {
    title: "À quel point t’es cuit ?", intro: "Raconte la scène. On te dit à combien chauffe la cuisine.",
    label: "Il s’est passé quoi ?", placeholder: "J’ai cliqué sur « Répondre à tous » et…", examples: "Besoin d’une idée ?",
    judge: "Voir mon verdict", privacy: "Pour rire. Ton histoire reste dans ce navigateur.", meter: "Niveau de cuisson",
    copy: "Copier le verdict", done: "Copié !", manual: "Copie ce verdict :", reset: "Recommencer",
    idle: "La cuisine t’attend", idleText: "Raconte la scène pour obtenir ton score et une idée pour te rattraper.",
    safe: ["Encore cru", "La cuisine est calme. Respire avant de trop cogiter.", "Si besoin, une petite correction honnête devrait suffire."],
    warm: ["Légèrement grillé", "Un peu gênant, mais largement rattrapable.", "Reconnais le quiproquo en une phrase et passe à la suite."],
    crispy: ["Bien croustillant", "Le groupe risque de te la ressortir encore un moment.", "Corrige ce que tu peux maintenant. Tu expliqueras le reste à tête reposée."],
    charred: ["Complètement cuit", "Le détecteur de fumée vient de rejoindre le groupe.", "Stoppe la réaction en chaîne. Dis à la personne concernée ce qui s’est passé et ce que tu vas faire."],
  },
};

export default function App() {
  const { language, theme, openSettings, t } = useApp();
  const locale = language === "fr" ? "fr" : "en";
  const c = words[locale];
  const [scenario, setScenario] = useState("");
  const [result, setResult] = useState<ReturnType<typeof judgeLocally> | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "done" | "manual">("idle");
  const field = useRef<HTMLTextAreaElement>(null);
  const resultHeading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (result) resultHeading.current?.focus(); }, [result]);
  const verdict = result ? c[result.tier] : null;
  const share = result && verdict ? `AM I C00KED? · ${result.score}% · ${verdict[0]}` : "";
  const edit = (value: string) => { setScenario(value); setResult(null); setCopyState("idle"); };
  const reset = () => { edit(""); field.current?.focus(); };
  const copy = async () => {
    try { await navigator.clipboard.writeText(share); setCopyState("done"); }
    catch { setCopyState("manual"); }
  };
  return <div className="kitchen" data-theme={theme} lang={locale}>
    <div className="k-wrap">
      <header className="k-top"><div className="k-brand"><Flame aria-hidden="true" size={19} /> AM I C00KED<span>?</span></div>
        <button type="button" className="k-icon" aria-label={t.settings} onClick={openSettings}><Settings aria-hidden="true" size={20} /></button></header>
      <main>
        <div className="k-hero"><div className="k-eyebrow"><span /> {locale === "fr" ? "LA CUISINE EST OUVERTE" : "THE KITCHEN IS OPEN"}</div><h1>{c.title}</h1><p>{c.intro}</p></div>
        <div className="k-grid">
          <form className="k-panel k-form" onSubmit={(event) => {
            event.preventDefault();
            if (scenario.trim().length < 8) return;
            setCopyState("idle");
            setResult(judgeLocally(scenario));
          }}>
            <label htmlFor="k-scenario">{c.label}</label>
            <textarea id="k-scenario" ref={field} rows={5} value={scenario} minLength={8} maxLength={limit} required aria-describedby="k-count k-privacy" onChange={(event) => edit(event.target.value)} placeholder={c.placeholder} />
            <p className="k-count" id="k-count">{scenario.length}/{limit}</p>
            <details className="k-examples"><summary>{c.examples}</summary><div>{examples[locale].map((example) =>
              <button type="button" key={example} onClick={() => { edit(example); field.current?.focus(); }}>{example}</button>
            )}</div></details>
            <button type="submit" className="k-submit" disabled={scenario.trim().length < 8}><Flame aria-hidden="true" size={18}/>{c.judge}<ArrowDown aria-hidden="true" size={16}/></button>
            <p id="k-privacy" className="k-privacy">{c.privacy}</p>
          </form>
          <section className="k-panel k-result" aria-label={c.meter}>
            <div className="k-eyebrow"><span /> {c.meter}</div>
            {result && verdict ? <>
              <div className="k-score">{result.score}<small>%</small></div>
              <meter className="k-meter" aria-label={c.meter} value={result.score} min={0} max={100} />
              <h2 tabIndex={-1} ref={resultHeading}>{verdict[0]}</h2><p>{verdict[1]}</p>
              <p className="k-tip">{verdict[2]}</p>
              <div className="k-actions"><button type="button" onClick={copy}><Copy size={17} aria-hidden="true"/>{c.copy}</button>
                <button type="button" onClick={reset}><RotateCcw size={17} aria-hidden="true"/>{c.reset}</button></div>
              <div role="status">{copyState === "done" ? c.done : copyState === "manual" ? <>{c.manual} <code>{share}</code></> : null}</div>
            </> : <div className="k-empty"><Flame size={36} aria-hidden="true"/><h2>{c.idle}</h2><p>{c.idleText}</p></div>}
          </section>
        </div>
      </main>
    </div>
    <SettingsModal />
  </div>;
}
