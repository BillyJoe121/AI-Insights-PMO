import { Wand2, LayoutTemplate, Link2 } from "lucide-react";
import { COLOR, FONT_HEAD } from "../../shared/tokens";
import { Card, SectionTitle } from "../../shared/ui";
import { TONES, AUDIENCES, type ToneOption, type AudienceOption, type VersionType } from "./types";
import { buildSections } from "./buildSections";

interface LinkEntry { label: string; url: string }

interface Props {
  tone: ToneOption;
  setTone: (t: ToneOption) => void;
  audience: AudienceOption;
  setAudience: (a: AudienceOption) => void;
  versionType: VersionType;
  setVersionType: (v: VersionType) => void;
  links: LinkEntry[];
  setLinks: (updater: (prev: LinkEntry[]) => LinkEntry[]) => void;
  showLinksEditor: boolean;
  setShowLinksEditor: (b: boolean) => void;
  onGenerate: () => void;
}

function ToneSelector({ tone, setTone }: Pick<Props, "tone" | "setTone">) {
  return (
    <Card padding={24}>
      <SectionTitle>Tono Narrativo (HU-46)</SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {(Object.entries(TONES) as Array<[ToneOption, typeof TONES[ToneOption]]>).map(([key, val]) => (
          <label
            key={key}
            style={{
              display: "flex", gap: 12, alignItems: "flex-start",
              padding: "12px 14px", borderRadius: 8,
              border: `2px solid ${tone === key ? COLOR.primary : COLOR.border}`,
              background: tone === key ? COLOR.primaryBgSoft : "#fff", cursor: "pointer",
            }}
          >
            <input type="radio" checked={tone === key} onChange={() => setTone(key)} style={{ accentColor: COLOR.primary, marginTop: 2 }} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: COLOR.ink }}>{val.label}</div>
              <div style={{ fontSize: 12, color: COLOR.inkMuted, marginTop: 2 }}>{val.desc}</div>
            </div>
          </label>
        ))}
      </div>
    </Card>
  );
}

function AudienceVersionSelector({ audience, setAudience, versionType, setVersionType }: Pick<Props, "audience" | "setAudience" | "versionType" | "setVersionType">) {
  return (
    <Card padding={24}>
      <SectionTitle>Audiencia (HU-47)</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
        {(Object.entries(AUDIENCES) as Array<[AudienceOption, typeof AUDIENCES[AudienceOption]]>).map(([key, val]) => (
          <button
            key={key}
            onClick={() => setAudience(key)}
            style={{
              padding: "12px 8px", borderRadius: 8,
              border: `2px solid ${audience === key ? COLOR.primary : COLOR.border}`,
              background: audience === key ? COLOR.primaryBgSoft : "#fff",
              cursor: "pointer", textAlign: "center",
            }}
          >
            <div style={{ fontSize: 18, marginBottom: 4 }}>{val.icon}</div>
            <div style={{ fontSize: 11, fontWeight: 600, color: audience === key ? COLOR.primary : COLOR.ink }}>{val.label}</div>
          </button>
        ))}
      </div>

      <div style={{ marginTop: 16 }}>
        <h4 style={{ fontSize: 13, fontWeight: 700, color: COLOR.ink, margin: "0 0 10px" }}>Versión del Informe (HU-42)</h4>
        <div style={{ display: "flex", gap: 8 }}>
          {(["corta", "completa"] as VersionType[]).map((v) => (
            <button
              key={v}
              onClick={() => setVersionType(v)}
              style={{
                flex: 1, padding: "10px", borderRadius: 8,
                border: `2px solid ${versionType === v ? COLOR.primary : COLOR.border}`,
                background: versionType === v ? COLOR.primaryBgSoft : "#fff",
                cursor: "pointer", fontSize: 13,
                fontWeight: versionType === v ? 700 : 400,
                color: versionType === v ? COLOR.primary : COLOR.inkMuted,
              }}
            >
              {v === "corta" ? "📄 Resumen Ejecutivo" : "📋 Informe Completo"}
            </button>
          ))}
        </div>
      </div>
    </Card>
  );
}

function TemplateSection({ tone, audience }: Pick<Props, "tone" | "audience">) {
  const sections = buildSections(tone, audience);
  return (
    <Card padding={24}>
      <SectionTitle icon={<LayoutTemplate size={16} color={COLOR.primary} />}>
        Plantilla del Informe (HU-47)
      </SectionTitle>
      {sections.map((s) => (
        <div key={s.id} style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "8px 0", borderBottom: `1px solid ${COLOR.surface}`,
        }}>
          <input type="checkbox" defaultChecked={s.enabled} disabled={s.required} style={{ accentColor: COLOR.primary }} />
          <span style={{ fontSize: 12, color: COLOR.ink, flex: 1 }}>{s.label}</span>
          {s.required && (
            <span style={{ fontSize: 10, color: COLOR.inkMuted, background: COLOR.surface, padding: "1px 6px", borderRadius: 4 }}>
              Obligatoria
            </span>
          )}
        </div>
      ))}
    </Card>
  );
}

function LinksEditor({ links, setLinks, showLinksEditor, setShowLinksEditor }: Pick<Props, "links" | "setLinks" | "showLinksEditor" | "setShowLinksEditor">) {
  return (
    <Card padding={20}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <SectionTitle icon={<Link2 size={14} color={COLOR.info} />} style={{ margin: 0 }}>
          Anexos y Enlaces (HU-36, HU-37)
        </SectionTitle>
        <button
          onClick={() => setShowLinksEditor(!showLinksEditor)}
          style={{ fontSize: 11, color: COLOR.info, background: "none", border: "none", cursor: "pointer" }}
        >
          {showLinksEditor ? "Ocultar" : "Editar"}
        </button>
      </div>
      {links.map((link, i) => (
        <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
          <Link2 size={12} color={COLOR.info} />
          {showLinksEditor ? (
            <input
              value={link.label}
              onChange={(e) => setLinks((prev) => prev.map((l, idx) => idx === i ? { ...l, label: e.target.value } : l))}
              style={{ fontSize: 12, border: `1px solid ${COLOR.border}`, borderRadius: 4, padding: "3px 8px", flex: 1 }}
            />
          ) : (
            <span style={{ fontSize: 12, color: COLOR.info, textDecoration: "underline", cursor: "pointer" }}>{link.label}</span>
          )}
        </div>
      ))}
    </Card>
  );
}

export function ConfigStep(props: Props) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <ToneSelector tone={props.tone} setTone={props.setTone} />
        <AudienceVersionSelector
          audience={props.audience} setAudience={props.setAudience}
          versionType={props.versionType} setVersionType={props.setVersionType}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <TemplateSection tone={props.tone} audience={props.audience} />
        <LinksEditor
          links={props.links} setLinks={props.setLinks}
          showLinksEditor={props.showLinksEditor} setShowLinksEditor={props.setShowLinksEditor}
        />

        <button
          onClick={props.onGenerate}
          style={{
            padding: "14px", background: `linear-gradient(135deg, ${COLOR.primary} 0%, ${COLOR.primaryLime} 100%)`,
            color: "#fff", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 700,
            cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
            gap: 10, fontFamily: FONT_HEAD, boxShadow: "0 4px 12px rgba(0,138,78,0.3)",
          }}
        >
          <Wand2 size={18} />
          Generar Informe — Tono {TONES[props.tone].label} · {AUDIENCES[props.audience].label}
        </button>
      </div>
    </div>
  );
}
