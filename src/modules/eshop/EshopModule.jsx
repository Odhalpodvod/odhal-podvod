import { useState } from "react";
import Topbar from "../../components/Topbar.jsx";
import ResultsCard from "../../components/ResultsCard.jsx";
import { useProgress } from "../../hooks/useProgress.js";
import { SHOPS } from "../../data/eshopy.js";
import { resultTier } from "../../utils/results.js";
import { evaluateShop, maxPointsOf } from "./eshopLogic.js";
import EshopIntro from "./EshopIntro.jsx";
import ShopPage from "./ShopPage.jsx";
import ShopTask from "./ShopTask.jsx";

const MODULE_ID = "eshop";
const MAX_POINTS = maxPointsOf(SHOPS);

export default function EshopModule() {
  const { saveModuleResult } = useProgress();

  // ===== Stav =====
  const [phase, setPhase] = useState("intro");       // "intro" → "practice" → "results"
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState("inspect");       // "inspect" → ("signals") → "done"
  const [opened, setOpened] = useState([]);          // otevřené části obchodu
  const [openSection, setOpenSection] = useState(null);
  const [selected, setSelected] = useState([]);      // označené signály
  const [results, setResults] = useState({});

  const shop = SHOPS[index];
  const totalPoints = Object.values(results).reduce((s, r) => s + r.points, 0);

  // ===== Akce =====
  function openPart(id) {
    setOpenSection(openSection === id ? null : id);
    if (!opened.includes(id)) setOpened([...opened, id]);
  }

  function finish(bought, signals) {
    const result = evaluateShop(shop, bought, signals);
    const newResults = { ...results, [shop.id]: result };
    setResults(newResults);
    setStep("done");
    window.scrollTo(0, 0);

    if (SHOPS.every(s => newResults[s.id])) {
      const total = Object.values(newResults).reduce((s, r) => s + r.points, 0);
      saveModuleResult(MODULE_ID, total, MAX_POINTS);
    }
  }

  function decide(bought) {
    if (bought) finish(true, []);
    else setStep("signals");
  }

  // Tlačítko „Koupit“ přímo na stránce obchodu
  function pageBuy() {
    if (step === "inspect" && opened.length >= 2) decide(true);
  }

  function toggleSignal(id) {
    setSelected(selected.includes(id) ? selected.filter(x => x !== id) : [...selected, id]);
  }

  function next() {
    if (index === SHOPS.length - 1) {
      saveModuleResult(MODULE_ID, totalPoints, MAX_POINTS);
      setPhase("results");
    } else {
      setIndex(index + 1);
      setStep("inspect");
      setOpened([]);
      setOpenSection(null);
      setSelected([]);
    }
    window.scrollTo(0, 0);
  }

  function retry() {
    setPhase("intro");
    setIndex(0);
    setStep("inspect");
    setOpened([]);
    setOpenSection(null);
    setSelected([]);
    setResults({});
    window.scrollTo(0, 0);
  }

  // ===== Vykreslení =====
  const topbar = <Topbar title="Falešné e-shopy" icon="cart" score={totalPoints} />;

  if (phase === "intro") {
    return <>{topbar}<EshopIntro onStart={() => { setPhase("practice"); window.scrollTo(0, 0); }} /></>;
  }

  if (phase === "results") {
    const pct = Math.round((totalPoints / MAX_POINTS) * 100);
    const tier = resultTier(pct, { great: "Výborně, falešný e-shop tě nenachytá" });
    const correct = Object.values(results).filter(r => r.decisionCorrect).length;
    return (
      <>
        {topbar}
        <ResultsCard
          icon={tier.icon}
          title={tier.title}
          score={`${totalPoints} / ${MAX_POINTS} bodů`}
          text={`Správně ses rozhodl u ${correct} z ${SHOPS.length} obchodů. Další cvičení je odemčené.`}
          onRetry={retry}
        />
      </>
    );
  }

  return (
    <>
      {topbar}
      <section className="container practice">
        <ShopTask
          shop={shop}
          index={index}
          total={SHOPS.length}
          step={step}
          opened={opened}
          selected={selected}
          result={results[shop.id]}
          onDecide={decide}
          onToggleSignal={toggleSignal}
          onConfirmSignals={() => finish(false, selected)}
          onNext={next}
        />
        <ShopPage shop={shop} openSection={openSection} onOpen={openPart} onBuy={pageBuy} />
      </section>
    </>
  );
}
