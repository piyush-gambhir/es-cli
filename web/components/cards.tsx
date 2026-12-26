import {
  ACCENT,
  Command,
  DEEP,
  FOG,
  INK,
  Line,
  NIGHT,
  PANEL,
  R,
  SOFT,
  SUN,
  Sheet,
  T,
  Tick,
} from '@/components/card-kit';

const source = [
  ['title', '"Trail running shoes"'],
  ['brand', '"Northfell"'],
  ['price', '119.00'],
  ['in_stock', 'true'],
  ['sizes', '[7, 8, 9, 10]'],
  ['rating', '4.6'],
];
const hits = [
  { before: '', match: 'Trail', after: ' running shoes', score: '9.84' },
  { before: 'Waterproof ', match: 'trail', after: ' boots', score: '7.12' },
  { before: 'Light ', match: 'trail', after: ' gaiters', score: '6.40' },
];
const nodes = [
  { name: 'search-1', shards: ['0', '2r', '3', '4r'] },
  { name: 'search-2', shards: ['1', '0r', '4', '3r'] },
  { name: 'search-3', shards: ['2', '1r', '5', '5r'] },
];
const days = [62, 70, 66, 81, 74, 96, 38];

/** What lives in an Elasticsearch cluster. */
export const cards = [
  <Sheet key="document" fill={NIGHT}>
    <T y={30} size={14} weight={600} fill="#ffffff">
      products / 8127
    </T>
    <T y={56} size={9} mono fill={FOG}>
      {'{'}
    </T>
    {source.map(([key, value], index) => (
      <T key={key} x={24} y={74 + index * 19} size={8.2} mono fill="#ffffff">
        <tspan style={{ fill: ACCENT }}>{`"${key}"`}</tspan>
        {`: ${value}`}
      </T>
    ))}
    <T y={190} size={9} mono fill={FOG}>
      {'}'}
    </T>
    <Command fill={FOG}>es document get</Command>
  </Sheet>,
  <Sheet key="health" fill="#46c57c">
    <T y={32} size={13} weight={600}>
      Cluster health
    </T>
    <circle cx="66" cy="92" r="38" style={{ fill: INK }} />
    <Tick x={66} y={92} s={4.2} color="#46c57c" />
    <T y={160} size={34} weight={600}>
      Green
    </T>
    <T y={178} size={9.5} weight={500}>
      3 nodes, no shard left out
    </T>
    <Command fill={INK}>es cluster health</Command>
  </Sheet>,
  <Sheet key="search">
    <R x={12} y={16} w={176} h={30} r={15} fill="#eef0f1" />
    <circle cx="29" cy="30" r="5" style={{ fill: 'none', stroke: INK, strokeWidth: 2 }} />
    <Line d="m33 34 4 4" color={INK} width={2} />
    <T x={44} y={34.5} size={12} weight={600}>
      trail
    </T>
    <T y={66} size={8} fill={SOFT}>
      128 results in 4 ms
    </T>
    {hits.map(({ before, match, after, score }, index) => (
      <g key={score}>
        <R x={16} y={78 + index * 42} w={32} h={32} r={7} fill={['#ffd9cf', '#d5e8ff', '#dff3d8'][index]} />
        <path
          d={`M${22} ${100 + index * 42}q4-1 8-9l5 4q3 2 8 2v5h-21z`}
          style={{ fill: ['#e4492f', '#3a7bd5', '#4f9e45'][index] }}
        />
        <T x={56} y={92 + index * 42} size={9.5} weight={600}>
          {before}
          <tspan style={{ fill: DEEP, textDecoration: 'underline', textDecorationThickness: 2 }}>{match}</tspan>
          {after}
        </T>
        <T x={56} y={104 + index * 42} size={7.5} fill={SOFT}>
          {`Score ${score}`}
        </T>
      </g>
    ))}
    <Command>es search query products</Command>
  </Sheet>,
  <Sheet key="shards" fill="#e9fbf8">
    <T y={30} size={14} weight={600}>
      Where shards live
    </T>
    {nodes.map(({ name, shards }, row) => (
      <g key={name}>
        <R x={12} y={44 + row * 54} w={176} h={48} r={8} fill="#ffffff" />
        <T x={20} y={57 + row * 54} size={8} weight={600}>
          {name}
        </T>
        {shards.map((shard, index) => (
          <g key={shard}>
            <R
              x={20 + index * 32}
              y={62 + row * 54}
              w={28}
              h={24}
              r={5}
              fill={shard.endsWith('r') ? '#bfe9e3' : DEEP}
            />
            <T
              x={34 + index * 32}
              y={78 + row * 54}
              size={10}
              weight={600}
              fill={shard.endsWith('r') ? INK : '#ffffff'}
              middle
            >
              {shard.replace('r', '')}
            </T>
          </g>
        ))}
      </g>
    ))}
    <Command>es shard list</Command>
  </Sheet>,
  <Sheet key="documents" fill={ACCENT}>
    <T y={32} size={13} weight={600}>
      Log lines this week
    </T>
    <T x={14} y={90} size={52} weight={600}>
      5.3M
    </T>
    <T y={108} size={9.5} weight={500}>
      4,127 of them are errors
    </T>
    {days.map((height, index) => (
      <g key={index}>
        <R x={16 + index * 24.4} y={214 - height} w={20} h={height} r={4} fill={INK} />
        <T x={26 + index * 24.4} y={228} size={8} weight={600} middle>
          {'MTWTFSS'[index]}
        </T>
      </g>
    ))}
    <Command fill={INK}>es search sql</Command>
  </Sheet>,
  <Sheet key="lifecycle" fill={PANEL}>
    <T y={30} size={14} weight={600} fill="#ffffff">
      How logs get old
    </T>
    {[
      { name: 'Hot', time: 'First 7 days', color: '#ff7a55', ink: INK },
      { name: 'Warm', time: 'Up to 30 days', color: SUN, ink: INK },
      { name: 'Cold', time: 'Up to 90 days', color: '#8cc4ff', ink: INK },
      { name: 'Deleted', time: 'After that', color: '#474b55', ink: '#ffffff' },
    ].map(({ name, time, color, ink }, index) => (
      <g key={name}>
        <R x={12} y={44 + index * 41} w={176 - index * 14} h={36} r={8} fill={color} />
        <T x={24} y={60 + index * 41} size={13} weight={600} fill={ink}>
          {name}
        </T>
        <T x={24} y={71 + index * 41} size={7.5} fill={ink}>
          {time}
        </T>
      </g>
    ))}
    <Command fill={FOG}>es ilm get logs-policy</Command>
  </Sheet>,
];
