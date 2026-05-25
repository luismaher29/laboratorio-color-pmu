import type { MixAnalysis } from '../types';
import { WarningCard } from './WarningCard';

type ResultPanelProps = {
  analysis: MixAnalysis;
};

const PropertyPill = ({ label, value }: { label: string; value: string }) => (
  <div className="rounded-2xl border border-stone-200 bg-white p-4">
    <span className="block text-xs font-bold uppercase tracking-[0.12em] text-ink-500">{label}</span>
    <strong className="mt-1 block text-lg text-ink-950">{value}</strong>
  </div>
);

export function ResultPanel({ analysis }: ResultPanelProps) {
  return (
    <section className="rounded-[2rem] border border-white/80 bg-white/90 p-5 shadow-soft md:p-6">
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div
          className="h-28 w-full rounded-3xl border border-stone-200 shadow-inner sm:w-36"
          style={{
            background: `radial-gradient(circle at 30% 22%, rgba(255,255,255,0.66), transparent 24%), ${analysis.displayColor}`,
          }}
          aria-label={`Muestra de color resultante ${analysis.color}`}
        />
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-rosepmu-700">Resultado educativo</p>
          <h2 className="mt-1 text-3xl font-semibold text-ink-950">{analysis.name}</h2>
          <p className="mt-2 text-sm font-semibold text-ink-500">{analysis.color.toUpperCase()}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <PropertyPill label="Temperatura" value={analysis.temperature} />
        <PropertyPill label="Profundidad" value={analysis.depth} />
        <PropertyPill label="Opacidad" value={analysis.opacity} />
        <PropertyPill label="Riesgo visual" value={analysis.risk} />
      </div>

      <div className="mt-6 rounded-3xl bg-stone-50 p-5">
        <h3 className="text-lg font-bold text-ink-950">Lectura técnica</h3>
        <div className="mt-4 grid gap-3">
          {analysis.reading.map((item) => (
            <p key={item} className="rounded-2xl bg-white px-4 py-3 text-sm leading-6 text-ink-700">
              {item}
            </p>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-bold text-ink-950">Advertencias educativas</h3>
        <div className="mt-4 grid gap-3">
          {analysis.warnings.length ? (
            analysis.warnings.map((warning) => (
              <WarningCard key={warning} tone="risk">
                {warning}
              </WarningCard>
            ))
          ) : (
            <WarningCard>No hay advertencias activas para esta lectura visual.</WarningCard>
          )}
        </div>
      </div>

      <div className="mt-6 rounded-3xl border border-rosepmu-100 bg-rosepmu-50 p-5 text-sm leading-6 text-ink-700">
        <strong className="block text-rosepmu-700">Aviso importante</strong>
        Esta herramienta es una simulación educativa. No formula tintas reales para fabricación ni reemplaza pruebas de
        laboratorio, regulación sanitaria, esterilidad, estabilidad, pH, viscosidad ni evaluación profesional.
      </div>
    </section>
  );
}
