import type { ReactNode } from 'react';

const nodes = [
  { name: 'search-1', cpu: 12, heap: 48 },
  { name: 'search-2', cpu: 27, heap: 63 },
  { name: 'search-3', cpu: 19, heap: 55 },
];

/** Out of 5,292,224 log lines, drawn as 1,000 dots. */
const levels = [
  { name: 'error', count: '4,127', dots: 1, color: 'var(--stop-fill)' },
  { name: 'warn', count: '61,894', dots: 12, color: 'var(--site-highlight)' },
  { name: 'info', count: '5,226,203', dots: 987, color: 'var(--site-accent)' },
];
const across = 50;

const days = [
  { day: 14, size: '1.1 GB', part: 1 },
  { day: 15, size: '1.1 GB', part: 1 },
  { day: 16, size: '1.1 GB', part: 1 },
  { day: 17, size: '1.1 GB', part: 1 },
  { day: 18, size: '463.2 MB', part: 0.41 },
];

const results = [Nodes, Levels, Days];

/** What the cluster answered. */
export function Scene({ session }: { session: number }) {
  const Result = results[session];
  return <Result />;
}

function Frame({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <div className="@container flex h-full flex-col">
      <p className="mb-3 flex justify-between gap-4 px-1 text-sm text-soft">
        <span>{title}</span>
        <span className="text-right">{note}</span>
      </p>
      {children}
    </div>
  );
}

function Nodes() {
  return (
    <Frame title="3 nodes" note="0 unassigned shards">
      <p className="mb-2 flex items-center gap-3 rounded-lg bg-accent px-4 py-3 text-on-accent">
        <span className="text-2xl font-semibold tracking-[-0.03em]">Green</span>
        <span className="ml-auto text-sm">0 tasks waiting</span>
      </p>
      <ul className="grid min-h-56 flex-1 grid-cols-3 gap-2">
        {nodes.map(({ name, cpu, heap }) => (
          <li key={name} className="flex flex-col rounded-lg bg-page p-2.5 @md:p-3">
            <h5 className="mb-2.5 text-sm font-semibold">{name}</h5>
            <div className="grid flex-1 grid-cols-2 gap-2">
              <Meter label="CPU" value={cpu} />
              <Meter label="Heap" value={heap} />
            </div>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col text-center">
      <div className="relative flex-1 overflow-hidden rounded-md bg-lift">
        <div className="absolute inset-x-0 bottom-0 bg-accent" style={{ height: `${value}%` }} />
      </div>
      <p className="mt-2 text-sm font-semibold tabular-nums @md:text-base">{value}%</p>
      <p className="text-xs text-soft">{label}</p>
    </div>
  );
}

function Levels() {
  const starts = levels.map((_, index) =>
    levels.slice(0, index).reduce((sum, { dots }) => sum + dots, 0),
  );
  return (
    <Frame title="logs-*" note="One dot is about 5,300 lines">
      <div className="grid flex-1 place-items-center rounded-lg bg-page p-4">
        <svg viewBox={`0 0 ${across} ${1000 / across}`} className="w-full" aria-hidden="true">
          {levels.map(({ name, dots, color }, level) => (
            <path
              key={name}
              d={Array.from({ length: dots }, (_, index) => {
                const at = starts[level] + index;
                return `M${(at % across) + 0.5} ${Math.floor(at / across) + 0.5}h0`;
              }).join('')}
              strokeWidth={0.68}
              strokeLinecap="round"
              style={{ stroke: color }}
            />
          ))}
        </svg>
      </div>
      <ul className="mt-2 grid grid-cols-3 gap-2">
        {levels.map(({ name, count, color }) => (
          <li key={name} className="rounded-lg bg-page px-3 py-2.5">
            <span className="flex items-center gap-2 text-sm text-soft">
              <span className="size-2.5 rounded-full" style={{ background: color }} />
              {name}
            </span>
            <span className="block text-sm font-semibold tabular-nums @md:text-lg">{count}</span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function Days() {
  return (
    <Frame title="logs-2026.12.*" note="Store size">
      <ul className="grid min-h-72 flex-1 grid-cols-5 gap-2 rounded-lg bg-page p-3">
        {days.map(({ day, size, part }) => (
          <li key={day} className="flex flex-col text-center">
            <div className="relative flex-1">
              <div
                className="absolute inset-x-0 bottom-0 rounded-md bg-accent"
                style={{ height: `${part * 86}%` }}
              >
                <span className="absolute inset-x-0 bottom-full mb-1.5 text-xs font-semibold leading-tight @md:text-sm">
                  {size}
                </span>
              </div>
            </div>
            <span className="mt-2 text-xs text-soft">{day} Dec</span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}
