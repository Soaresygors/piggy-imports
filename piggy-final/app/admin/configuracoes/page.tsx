"use client";
import { useEffect, useState } from "react";
import { getSettings, saveSettings, Settings } from "@/lib/storage";

export default function AdminSettings() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSettings(getSettings());
  }, []);

  const handleSave = () => {
    if (!settings) return;
    saveSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (!settings) return null;

  const update = (k: keyof Settings, v: string) => setSettings({ ...settings, [k]: v });

  return (
    <div className="p-8 max-w-2xl">
      <h1 className="headline text-3xl text-piggy-dark mb-1">Configurações</h1>
      <p className="text-sm text-piggy-subtle mb-6">Personalize textos e contatos do site</p>

      <div className="bg-white rounded-2xl p-6 md:p-8 space-y-6">
        <Section title="Informações gerais">
          <Input
            label="Nome do site"
            value={settings.siteName}
            onChange={(v) => update("siteName", v)}
          />
          <Input
            label="Email de contato"
            value={settings.contactEmail}
            onChange={(v) => update("contactEmail", v)}
          />
          <Input
            label="Telefone"
            value={settings.contactPhone}
            onChange={(v) => update("contactPhone", v)}
          />
          <Input
            label="WhatsApp (com 55)"
            value={settings.whatsapp}
            onChange={(v) => update("whatsapp", v)}
          />
        </Section>

        <hr className="border-piggy-line" />

        <Section title="Faixa do topo (announcement)">
          <Input
            label="Texto do announcement"
            value={settings.announcementText}
            onChange={(v) => update("announcementText", v)}
          />
        </Section>

        <hr className="border-piggy-line" />

        <Section title="Hero principal">
          <Input
            label="Eyebrow (cima do título)"
            value={settings.heroEyebrow}
            onChange={(v) => update("heroEyebrow", v)}
          />
          <Input label="Título" value={settings.heroTitle} onChange={(v) => update("heroTitle", v)} />
          <Textarea
            label="Subtítulo"
            value={settings.heroSubtitle}
            onChange={(v) => update("heroSubtitle", v)}
          />
        </Section>

        <button
          onClick={handleSave}
          className={`w-full px-6 py-3 rounded-full text-sm font-medium transition shadow-lg ${
            saved
              ? "bg-green-500 text-white"
              : "bg-piggy-navy text-white hover:scale-[1.01]"
          }`}
        >
          {saved ? "✓ Salvo!" : "Salvar configurações"}
        </button>

        <p className="text-xs text-piggy-subtle">
          💡 Use{" "}
          <code className="bg-piggy-gray px-1 rounded">getSettings()</code> de{" "}
          <code className="bg-piggy-gray px-1 rounded">@/lib/storage</code> nos componentes para
          aplicar essas configurações.
        </p>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-xs uppercase tracking-widest text-piggy-subtle mb-3">{title}</h2>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-piggy-dark mb-1">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-piggy-gray border border-piggy-line rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-piggy-navy"
      />
    </div>
  );
}

function Textarea({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-piggy-dark mb-1">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        className="w-full bg-piggy-gray border border-piggy-line rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-piggy-navy"
      />
    </div>
  );
}
