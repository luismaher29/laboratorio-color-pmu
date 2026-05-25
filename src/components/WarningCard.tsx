type WarningCardProps = {
  children: string;
  tone?: 'notice' | 'risk';
};

export function WarningCard({ children, tone = 'notice' }: WarningCardProps) {
  const styles =
    tone === 'risk'
      ? 'border-amber-200 bg-amber-50 text-amber-950'
      : 'border-rosepmu-100 bg-rosepmu-50 text-ink-700';

  return <div className={`rounded-2xl border px-4 py-3 text-sm leading-6 ${styles}`}>{children}</div>;
}
