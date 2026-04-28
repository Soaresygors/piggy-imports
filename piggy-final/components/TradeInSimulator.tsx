"use client";
import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  tradeInModels,
  storageOptions,
  conditionOptions,
  accessories,
  IPhoneModel,
  Condition,
} from "@/data/tradeIn";
import { saveLead } from "@/lib/storage";

const STEPS = ["Modelo", "Armazenamento", "Estado", "Bateria", "Extras", "Contato", "Resultado"];

export default function TradeInSimulator() {
  const [step, setStep] = useState(0);
  const [model, setModel] = useState<IPhoneModel | null>(null);
  const [storage, setStorage] = useState<string>("");
  const [condition, setCondition] = useState<Condition | "">("");
  const [battery, setBattery] = useState(85);
  const [extras, setExtras] = useState<string[]>([]);
  const [displayValue, setDisplayValue] = useState(0);

  // Lead capture
  const [leadName, setLeadName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadSaved, setLeadSaved] = useState(false);

  // Cálculo do valor estimado em tempo real
  const finalValue = useMemo(() => {
    if (!model || !storage || !condition) return 0;
    const stMul = storageOptions.find((s) => s.id === storage)?.multiplier ?? 1;
    const cdMul = conditionOptions.find((c) => c.id === condition)?.multiplier ?? 1;
    const battMul = 0.7 + (battery / 100) * 0.3;
    const accBonus = extras.reduce(
      (s, id) => s + (accessories.find((a) => a.id === id)?.bonus ?? 0),
      0
    );
    return Math.round(model.baseValue * stMul * cdMul * battMul + accBonus);
  }, [model, storage, condition, battery, extras]);

  // Counter animado no resultado (passo 6)
  useEffect(() => {
    if (step !== 6 || !finalValue) return;
    let raf: number;
    const start = Date.now();
    const dur = 1500;
    const animate = () => {
      const p = Math.min((Date.now() - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplayValue(Math.round(finalValue * eased));
      if (p < 1) raf = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(raf);
  }, [step, finalValue]);

  const canAdvance = () => {
    if (step === 0) return !!model;
    if (step === 1) return !!storage;
    if (step === 2) return !!condition;
    if (step === 5) return leadSaved;
    return true;
  };

  const reset = () => {
    setStep(0);
    setModel(null);
    setStorage("");
    setCondition("");
    setBattery(85);
    setExtras([]);
    setDisplayValue(0);
    setLeadName("");
    setLeadEmail("");
    setLeadPhone("");
    setLeadSaved(false);
  };

  const handleSaveLead = () => {
    if (!leadName || !leadEmail || !model) return;

    saveLead({
      name: leadName,
      email: leadEmail,
      phone: leadPhone,
      source: "trade-in",
      tradeInDetails: {
        model: model.label,
        storage,
        condition: condition as string,
        battery,
        extras,
        estimatedValue: finalValue,
      },
    });
    setLeadSaved(true);
    setTimeout(() => setStep(6), 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-piggy-gray/40 to-white">
      {step === 6 && <Confetti />}

      {/* Hero do passo */}
      <div className="max-w-4xl mx-auto px-6 pt-16 pb-8">
        <div className="text-center mb-12 animate-fade-up">
          <p className="text-piggy-subtle text-xs tracking-widest uppercase mb-2">
            Troca Inteligente
          </p>
          <h1 className="headline text-4xl md:text-6xl text-piggy-dark leading-tight">
            Troque seu iPhone.
            <br />
            <span className="text-piggy-navy">Ganhe no novo.</span>
          </h1>
          <p className="text-piggy-subtle mt-4 max-w-md mx-auto text-sm">
            Avaliação em segundos. Confirmação após inspeção física do aparelho.
          </p>
        </div>

        {/* Progress bar */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs text-piggy-subtle">
              Passo {Math.min(step + 1, 7)} de 7
            </p>
            {step > 0 && step < 6 && (
              <button
                onClick={() => setStep((s) => s - 1)}
                className="text-xs text-piggy-subtle hover:text-piggy-dark transition"
              >
                ← Voltar
              </button>
            )}
          </div>
          <div className="h-1 bg-piggy-line rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-piggy-navy to-blue-500 rounded-full transition-all duration-700 ease-out"
              style={{ width: `${((step + 1) / 7) * 100}%` }}
            />
          </div>
          <div className="hidden sm:flex justify-between mt-3">
            {STEPS.map((s, i) => (
              <span
                key={s}
                className={`text-[10px] tracking-wide transition-colors duration-300 ${
                  i <= step ? "text-piggy-navy font-medium" : "text-piggy-subtle"
                }`}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Conteúdo dos passos com animação a cada mudança */}
      <div className="max-w-4xl mx-auto px-6 pb-32">
        <div key={step} className="animate-fade-up">
          {step === 0 && <StepModel selected={model} onSelect={setModel} />}
          {step === 1 && <StepStorage selected={storage} onSelect={setStorage} />}
          {step === 2 && <StepCondition selected={condition} onSelect={setCondition} />}
          {step === 3 && <StepBattery value={battery} onChange={setBattery} />}
          {step === 4 && <StepExtras selected={extras} onChange={setExtras} />}
          {step === 5 && (
            <StepContact
              name={leadName}
              email={leadEmail}
              phone={leadPhone}
              finalValue={finalValue}
              saved={leadSaved}
              onNameChange={setLeadName}
              onEmailChange={setLeadEmail}
              onPhoneChange={setLeadPhone}
              onSubmit={handleSaveLead}
            />
          )}
          {step === 6 && (
            <StepResult
              displayValue={displayValue}
              finalValue={finalValue}
              model={model!}
              onReset={reset}
            />
          )}
        </div>

        {/* Pill flutuante com estimativa parcial */}
        {step > 0 && step < 5 && finalValue > 0 && (
          <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-piggy-navy text-white px-5 py-2.5 rounded-full shadow-2xl flex items-center gap-3 animate-fade-up z-40">
            <span className="text-[10px] uppercase tracking-widest text-white/60">
              Estimativa
            </span>
            <span className="font-semibold text-sm">
              R$ {finalValue.toLocaleString("pt-BR")}
            </span>
          </div>
        )}

        {/* Botão avançar */}
        {step < 5 && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setStep((s) => s + 1)}
              disabled={!canAdvance()}
              className="bg-piggy-navy text-white px-10 py-4 rounded-full font-medium hover:scale-105 active:scale-100 transition disabled:opacity-30 disabled:scale-100 disabled:cursor-not-allowed shadow-lg"
            >
              {step === 4 ? "Calcular meu valor →" : "Continuar →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ========== PASSO 1: MODELO ==========
function StepModel({
  selected,
  onSelect,
}: {
  selected: IPhoneModel | null;
  onSelect: (m: IPhoneModel) => void;
}) {
  return (
    <div>
      <h2 className="headline text-2xl md:text-4xl text-piggy-dark mb-2">Qual seu modelo?</h2>
      <p className="text-piggy-subtle mb-8">Selecione o iPhone que você quer trocar.</p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {tradeInModels.map((m) => (
          <button
            key={m.id}
            onClick={() => onSelect(m)}
            className={`group relative p-5 rounded-2xl border-2 text-left transition-all duration-300 ${
              selected?.id === m.id
                ? "border-piggy-navy bg-white shadow-lg scale-[1.02]"
                : "border-piggy-line bg-white hover:border-piggy-subtle hover:shadow-md"
            }`}
          >
            <div className="relative h-20 mb-3 bg-piggy-gray rounded-xl overflow-hidden">
              <Image src={m.image} alt={m.label} fill className="object-contain p-2" />
            </div>
            <p className="font-semibold text-sm text-piggy-dark">{m.label}</p>
            <p className="text-[10px] text-piggy-subtle mt-1">
              {m.generation} · até R$ {m.baseValue.toLocaleString("pt-BR")}
            </p>
            {selected?.id === m.id && (
              <div className="absolute top-3 right-3 w-6 h-6 bg-piggy-navy rounded-full flex items-center justify-center animate-scale-in">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

// ========== PASSO 2: ARMAZENAMENTO ==========
function StepStorage({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div>
      <h2 className="headline text-2xl md:text-4xl text-piggy-dark mb-2">
        Quanto de armazenamento?
      </h2>
      <p className="text-piggy-subtle mb-8">Mais espaço, mais valor de troca.</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {storageOptions.map((s) => (
          <button
            key={s.id}
            onClick={() => onSelect(s.id)}
            className={`p-6 rounded-2xl border-2 text-center transition-all duration-300 ${
              selected === s.id
                ? "border-piggy-navy bg-piggy-navy text-white scale-105 shadow-lg"
                : "border-piggy-line bg-white hover:border-piggy-subtle hover:shadow-md"
            }`}
          >
            <p
              className={`text-2xl font-bold mb-1 ${
                selected === s.id ? "text-white" : "text-piggy-dark"
              }`}
            >
              {s.label}
            </p>
            <p
              className={`text-xs ${
                selected === s.id ? "text-white/70" : "text-piggy-subtle"
              }`}
            >
              +{Math.round((s.multiplier - 1) * 100)}% no valor
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

// ========== PASSO 3: ESTADO ==========
function StepCondition({
  selected,
  onSelect,
}: {
  selected: Condition | "";
  onSelect: (c: Condition) => void;
}) {
  return (
    <div>
      <h2 className="headline text-2xl md:text-4xl text-piggy-dark mb-2">
        Qual o estado do seu iPhone?
      </h2>
      <p className="text-piggy-subtle mb-8">Seja honesto — a inspeção final confirma o valor.</p>
      <div className="grid md:grid-cols-2 gap-4">
        {conditionOptions.map((c) => (
          <button
            key={c.id}
            onClick={() => onSelect(c.id)}
            className={`p-6 rounded-2xl border-2 text-left transition-all duration-300 ${
              selected === c.id
                ? "border-piggy-navy bg-white shadow-lg scale-[1.02]"
                : "border-piggy-line bg-white hover:border-piggy-subtle hover:shadow-md"
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="text-4xl">{c.emoji}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-semibold text-lg text-piggy-dark">{c.label}</p>
                  <span className="text-xs text-piggy-subtle">
                    {Math.round(c.multiplier * 100)}% do valor
                  </span>
                </div>
                <p className="text-sm text-piggy-subtle">{c.description}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ========== PASSO 4: BATERIA ==========
function StepBattery({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  const color = value >= 85 ? "#10b981" : value >= 70 ? "#f59e0b" : "#ef4444";
  const label = value >= 85 ? "Excelente" : value >= 70 ? "Boa" : "Comprometida";

  return (
    <div>
      <h2 className="headline text-2xl md:text-4xl text-piggy-dark mb-2">Saúde da bateria?</h2>
      <p className="text-piggy-subtle mb-12">
        Confira em <span className="text-piggy-dark">Ajustes › Bateria › Saúde da Bateria</span>
      </p>

      <div className="flex flex-col items-center mb-12">
        <svg width="240" height="130" viewBox="0 0 220 120">
          <rect
            x="2"
            y="2"
            width="200"
            height="116"
            rx="20"
            fill="none"
            stroke="#D2D2D7"
            strokeWidth="3"
          />
          <rect x="206" y="40" width="12" height="40" rx="3" fill="#D2D2D7" />
          <rect
            x="14"
            y="14"
            width={(value / 100) * 176}
            height="92"
            rx="12"
            fill={color}
            style={{ transition: "width 0.3s ease, fill 0.3s ease" }}
          />
          <text
            x="110"
            y="72"
            textAnchor="middle"
            fill={value > 30 ? "white" : "#1D1D1F"}
            fontSize="36"
            fontWeight="700"
            style={{ transition: "fill 0.3s" }}
          >
            {value}%
          </text>
        </svg>
        <p className="mt-4 text-sm font-medium" style={{ color }}>
          {label}
        </p>
      </div>

      <div className="max-w-lg mx-auto">
        <input
          type="range"
          min="50"
          max="100"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-2 bg-piggy-line rounded-full appearance-none cursor-pointer slider-piggy"
        />
        <div className="flex justify-between mt-2 text-xs text-piggy-subtle">
          <span>50%</span>
          <span>75%</span>
          <span>100%</span>
        </div>
      </div>
    </div>
  );
}

// ========== PASSO 5: EXTRAS ==========
function StepExtras({
  selected,
  onChange,
}: {
  selected: string[];
  onChange: (s: string[]) => void;
}) {
  const toggle = (id: string) =>
    onChange(selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id]);

  return (
    <div>
      <h2 className="headline text-2xl md:text-4xl text-piggy-dark mb-2">O que vem junto?</h2>
      <p className="text-piggy-subtle mb-8">Acessórios originais aumentam o valor da troca.</p>
      <div className="grid grid-cols-2 gap-4">
        {accessories.map((a) => {
          const isSel = selected.includes(a.id);
          return (
            <button
              key={a.id}
              onClick={() => toggle(a.id)}
              className={`p-5 rounded-2xl border-2 text-left transition-all duration-300 ${
                isSel
                  ? "border-piggy-navy bg-white shadow-lg scale-[1.02]"
                  : "border-piggy-line bg-white hover:border-piggy-subtle hover:shadow-md"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="text-3xl">{a.emoji}</div>
                <div className="flex-1">
                  <p className="font-semibold text-sm text-piggy-dark">{a.label}</p>
                  <p className="text-xs text-green-600 font-medium">+R$ {a.bonus}</p>
                </div>
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition ${
                    isSel ? "bg-piggy-navy border-piggy-navy" : "border-piggy-line"
                  }`}
                >
                  {isSel && (
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ========== PASSO 6: CONTATO (CAPTURA DE LEAD) ==========
function StepContact({
  name,
  email,
  phone,
  finalValue,
  saved,
  onNameChange,
  onEmailChange,
  onPhoneChange,
  onSubmit,
}: {
  name: string;
  email: string;
  phone: string;
  finalValue: number;
  saved: boolean;
  onNameChange: (v: string) => void;
  onEmailChange: (v: string) => void;
  onPhoneChange: (v: string) => void;
  onSubmit: () => void;
}) {
  const [emailError, setEmailError] = useState("");

  const validateAndSubmit = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setEmailError("Digite um e-mail válido");
      return;
    }
    setEmailError("");
    onSubmit();
  };

  return (
    <div className="relative">
      {/* Valor borrado ao fundo (teaser) */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none opacity-30 blur-xl">
        <p className="text-xs text-piggy-subtle uppercase tracking-widest mb-2">Sua oferta</p>
        <p className="headline text-7xl md:text-9xl font-bold text-piggy-navy">
          R$ {finalValue.toLocaleString("pt-BR")}
        </p>
      </div>

      {/* Card sobre o blur */}
      <div className="relative bg-white border border-piggy-line rounded-3xl p-8 md:p-12 max-w-xl mx-auto shadow-2xl text-center animate-scale-in">
        <div className="inline-block mb-4 px-3 py-1 bg-piggy-navy/10 text-piggy-navy rounded-full text-[10px] tracking-widest uppercase font-medium">
          Quase lá
        </div>
        <h2 className="headline text-3xl md:text-4xl text-piggy-dark mb-3">
          Onde enviamos sua proposta?
        </h2>
        <p className="text-piggy-subtle mb-8 text-sm">
          Receba o detalhamento da sua avaliação e ofertas exclusivas para troca por um iPhone novo.
        </p>

        <div className="space-y-3 text-left">
          <div>
            <label className="block text-xs font-medium text-piggy-dark mb-1.5">
              Nome completo
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
              placeholder="Seu nome"
              className="w-full bg-piggy-gray border border-piggy-line rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-piggy-navy"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-piggy-dark mb-1.5">E-mail</label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                onEmailChange(e.target.value);
                setEmailError("");
              }}
              placeholder="seu@email.com"
              className={`w-full bg-piggy-gray border rounded-xl px-4 py-3 text-sm focus:outline-none ${
                emailError ? "border-red-400" : "border-piggy-line focus:border-piggy-navy"
              }`}
            />
            {emailError && <p className="text-xs text-red-500 mt-1">{emailError}</p>}
          </div>
          <div>
            <label className="block text-xs font-medium text-piggy-dark mb-1.5">
              WhatsApp <span className="text-piggy-subtle font-normal">(opcional)</span>
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => onPhoneChange(e.target.value)}
              placeholder="(11) 9 0000-0000"
              className="w-full bg-piggy-gray border border-piggy-line rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-piggy-navy"
            />
          </div>
        </div>

        <button
          onClick={validateAndSubmit}
          disabled={!name || !email || saved}
          className={`w-full mt-6 px-8 py-4 rounded-full font-medium transition shadow-lg ${
            saved
              ? "bg-green-500 text-white"
              : "bg-piggy-navy text-white hover:scale-[1.02] active:scale-100 disabled:opacity-30 disabled:scale-100 disabled:cursor-not-allowed"
          }`}
        >
          {saved ? "✓ Tudo certo! Revelando sua oferta..." : "Ver minha proposta"}
        </button>

        <p className="text-[10px] text-piggy-subtle mt-4">
          Ao continuar, você concorda em receber comunicações da Piggy Imports. Seus dados estão
          seguros e nunca serão compartilhados.
        </p>
      </div>
    </div>
  );
}

// ========== PASSO 7: RESULTADO ==========
function StepResult({
  displayValue,
  finalValue,
  model,
  onReset,
}: {
  displayValue: number;
  finalValue: number;
  model: IPhoneModel;
  onReset: () => void;
}) {
  const newPhonePrice = 12999; // iPhone 17 Pro Max
  const finalPrice = Math.max(0, newPhonePrice - finalValue);

  return (
    <div className="text-center">
      <div className="inline-block mb-6 px-4 py-1.5 bg-piggy-navy/10 text-piggy-navy rounded-full text-xs tracking-widest uppercase font-medium animate-fade-up">
        🎉 Sua oferta chegou
      </div>
      <h2 className="headline text-2xl md:text-3xl text-piggy-subtle mb-4">
        Seu {model?.label} vale
      </h2>
      <div className="mb-8">
        <p className="headline text-7xl md:text-9xl font-bold text-piggy-navy">
          R$ {displayValue.toLocaleString("pt-BR")}
        </p>
      </div>

      <div className="bg-white border border-piggy-line rounded-3xl p-6 md:p-8 max-w-md mx-auto mb-8 shadow-sm animate-fade-up">
        <p className="text-xs text-piggy-subtle mb-4 tracking-widest uppercase">
          Aplique no iPhone 17 Pro Max
        </p>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-piggy-dark">
            <span className="text-piggy-subtle">iPhone 17 Pro Max</span>
            <span>R$ {newPhonePrice.toLocaleString("pt-BR")}</span>
          </div>
          <div className="flex justify-between text-green-600">
            <span>Sua troca</span>
            <span>− R$ {finalValue.toLocaleString("pt-BR")}</span>
          </div>
          <div className="border-t border-piggy-line pt-3 mt-3 flex justify-between text-lg font-semibold text-piggy-dark">
            <span>Você paga</span>
            <span>R$ {finalPrice.toLocaleString("pt-BR")}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/produtos/iphone-17-pro-max"
          className="bg-piggy-navy text-white px-8 py-3 rounded-full font-medium hover:scale-105 transition shadow-lg"
        >
          Aplicar e comprar iPhone 17 Pro Max
        </Link>
        <button
          onClick={onReset}
          className="border border-piggy-line text-piggy-dark px-8 py-3 rounded-full font-medium hover:bg-piggy-gray transition"
        >
          Nova simulação
        </button>
      </div>

      <p className="text-xs text-piggy-subtle mt-8 max-w-md mx-auto">
        Valor preliminar baseado nas suas respostas. O valor final é confirmado após inspeção
        física do aparelho. Em breve você receberá nossa proposta detalhada por email.
      </p>
    </div>
  );
}

// ========== CONFETE ==========
function Confetti() {
  const pieces = Array.from({ length: 40 });
  const colors = ["#0F1A2E", "#3b82f6", "#10b981", "#f59e0b", "#ec4899"];
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-30">
      {pieces.map((_, i) => (
        <span
          key={i}
          className="absolute top-0 w-2 h-3 rounded-sm"
          style={{
            left: `${Math.random() * 100}%`,
            background: colors[i % colors.length],
            animation: `confetti-fall ${2 + Math.random() * 2}s linear ${
              Math.random() * 0.5
            }s forwards`,
            transform: `rotate(${Math.random() * 360}deg)`,
          }}
        />
      ))}
    </div>
  );
}
