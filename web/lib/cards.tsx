import {
  ACCENT,
  BAD,
  type CardData,
  DEEP,
  DEEPER,
  FOG,
  GOOD,
  HIGHLIGHT,
  INK,
  R,
  SOFT,
  T,
  Tick,
} from '@/components/card-kit';

const SUN = '#ffd84d';

const source = [
  ['title', '"Trail running shoes"'],
  ['brand', '"Northfell"'],
  ['price', '119'],
  ['in_stock', 'true'],
  ['sizes', '[7, 8, 9, 10]'],
  ['rating', '4.6'],
];

/** The copies of the products index on each node: its shard number, and whether it is the primary. */
const nodes = [
  { name: 'search-1', shards: [[0, true], [2, false]] },
  { name: 'search-2', shards: [[0, false], [1, true]] },
  { name: 'search-3', shards: [[1, false], [2, true]] },
] as const;

const days = [
  ['12.14', '1.1gb', 1],
  ['12.15', '1.1gb', 1],
  ['12.16', '1.1gb', 1],
  ['12.17', '1.1gb', 1],
  ['12.18', '463.2mb', 0.41],
] as const;

/** One cluster, five views of it. Each card shows only what its command prints, with the facts of demo.json. */
export const cards: CardData[] = [
  {
    command: 'es cluster health',
    fill: '#ffffff',
    face: (
      <>
        <circle cx="58" cy="60" r="42" style={{ fill: GOOD }} />
        <Tick x={58} y={60} s={4.6} />
        <T x={14} y={146} size={46} weight={650}>
          Green
        </T>
        {[
          ['Nodes', '3'],
          ['Active shards', '18'],
          ['Unassigned', '0'],
        ].map(([label, value], index) => (
          <g key={label}>
            <T y={169 + index * 18} size={12} fill={SOFT}>
              {label}
            </T>
            <T x={184} y={169 + index * 18} size={12} weight={600} end>
              {value}
            </T>
          </g>
        ))}
      </>
    ),
  },
  {
    command: `es search sql --query 'SELECT level, COUNT(*) FROM "logs-*" GROUP BY level'`,
    fill: SUN,
    face: (
      <>
        <T y={34} size={13} weight={600}>
          Errors in the logs
        </T>
        <T x={13} y={88} size={62} weight={650}>
          4,127
        </T>
        {/* Errors are the odd ones out. */}
        <path
          d={Array.from({ length: 70 }, (_, index) =>
            index === 31 ? '' : `M${22 + (index % 14) * 12} ${110 + Math.floor(index / 14) * 12}h0`,
          ).join('')}
          strokeWidth="6"
          strokeLinecap="round"
          style={{ stroke: INK }}
        />
        <circle cx="58" cy="134" r="9" style={{ fill: SUN }} />
        <circle cx="58" cy="134" r="7" style={{ fill: BAD }} />
        {[
          ['info', '5,226,203'],
          ['warn', '61,894'],
        ].map(([level, count], index) => (
          <g key={level}>
            <T y={180 + index * 17} size={12}>
              {level}
            </T>
            <T x={184} y={180 + index * 17} size={12} weight={600} end>
              {count}
            </T>
          </g>
        ))}
      </>
    ),
  },
  {
    command: 'es document get products 8127',
    fill: DEEP,
    dark: true,
    face: (
      <>
        <T y={36} size={20} weight={650} fill="#ffffff">
          products / 8127
        </T>
        <R x={12} y={52} w={176} h={154} r={10} fill={DEEPER} />
        {source.map(([key, value], index) => (
          <g key={key} style={{ fontFamily: 'var(--font-mono)' }}>
            <text x={22} y={76 + index * 23} fontSize={9.5} style={{ fill: ACCENT }}>
              {key}
            </text>
            <text x={76} y={76 + index * 23} fontSize={8} style={{ fill: '#ffffff' }}>
              {value}
            </text>
          </g>
        ))}
      </>
    ),
  },
  {
    command: 'es shard list --index products',
    fill: ACCENT,
    face: (
      <>
        <T y={36} size={20} weight={650}>
          Every shard, twice
        </T>
        {nodes.map(({ name, shards }, row) => (
          <g key={name}>
            <R x={12} y={50 + row * 53} w={176} h={48} r={10} fill="#ffffff" />
            <T x={24} y={78 + row * 53} size={13} weight={600}>
              {name}
            </T>
            {shards.map(([shard, primary], index) => (
              <g key={shard}>
                <R x={102 + index * 41} y={56 + row * 53} w={36} h={36} r={8} fill={primary ? INK : HIGHLIGHT} />
                <T
                  x={125 + index * 41}
                  y={77 + row * 53}
                  size={17}
                  weight={650}
                  fill={primary ? '#ffffff' : INK}
                  end
                >
                  {shard}
                </T>
                <T
                  x={index ? 170 : 129}
                  y={87.5 + row * 53}
                  size={7}
                  weight={600}
                  fill={primary ? FOG : INK}
                  end
                >
                  {primary ? 'p' : 'r'}
                </T>
              </g>
            ))}
          </g>
        ))}
      </>
    ),
  },
  {
    command: 'es index list --pattern "logs-*"',
    fill: HIGHLIGHT,
    face: (
      <>
        <T y={36} size={20} weight={650}>
          Five days of logs
        </T>
        {days.map(([day, size, part], index) => (
          <g key={day}>
            <R x={12} y={51 + index * 32} w={176} h={28} r={7} fill="#ffffff" />
            <R x={12} y={51 + index * 32} w={176 * part} h={28} r={7} fill={INK} />
            <T x={22} y={69.5 + index * 32} size={12} weight={600} fill="#ffffff">
              {day}
            </T>
            <T x={178} y={69.5 + index * 32} size={12} weight={600} fill={part === 1 ? '#ffffff' : INK} end>
              {size}
            </T>
          </g>
        ))}
      </>
    ),
  },
];
