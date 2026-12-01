import { FLAGS } from './flag-data';

export function Flag({ code, className }: { code: keyof typeof FLAGS | string; className?: string }) {
  const f = FLAGS[code];
  if (!f) return null;
  return (
    <svg viewBox="0 0 30 20" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {f.svg}
    </svg>
  );
}
