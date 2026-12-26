import { Badge, Box, Canvas, Grow, Move, type SceneProps, Text, View } from '@/components/scene-kit';

const nodes = [
  { name: 'search-1', cpu: 12, heap: 48 },
  { name: 'search-2', cpu: 27, heap: 63 },
  { name: 'search-3', cpu: 19, heap: 55 },
];
const days = [
  { day: '14', size: '1.1 GB', part: 1 },
  { day: '15', size: '1.1 GB', part: 1 },
  { day: '16', size: '1.1 GB', part: 1 },
  { day: '17', size: '1.1 GB', part: 1 },
  { day: '18', size: '463 MB', part: 0.41 },
];

/** Shards settle onto their nodes, one red dot hides in a thousand, days stack up. */
export function Scene({ session, step, done }: SceneProps) {
  const settled = session === 0 && step >= 1;
  return (
    <Canvas>
      <View on={session === 0}>
        {nodes.map(({ name, cpu, heap }, node) => (
          <g key={name} transform={`translate(${16 + node * 152} 50)`}>
            <Box w={144} h={262} r={14} />
            <Text x={16} y={30} bold>
              {name}
            </Text>
            {[0, 1, 2, 3, 4, 5].map((shard) => (
              <Move
                key={shard}
                x={16 + (shard % 3) * 39}
                y={settled ? 48 + Math.floor(shard / 3) * 39 : -110}
                show={settled}
                delay={(shard * 3 + node) * 55}
              >
                <Box w={33} h={33} r={7} fill={shard % 2 ? 'accent' : 'brand'} />
              </Move>
            ))}
            {[
              ['CPU', cpu],
              ['Heap', heap],
            ].map(([label, value], row) => (
              <Move key={label} show={session === 0 && step >= 2} delay={node * 120 + row * 80}>
                <Text x={16} y={156 + row * 48} size={13} color="soft">
                  {label}
                </Text>
                <Text x={128} y={156 + row * 48} size={13} anchor="end" bold>
                  {`${value}%`}
                </Text>
                <rect x="16" y={165 + row * 48} width="112" height="8" rx="4" fill="var(--line)" />
                <Grow
                  x={16}
                  y={165 + row * 48}
                  w={(112 * Number(value)) / 100}
                  h={8}
                  on={session === 0 && step >= 2}
                  color="brand"
                  delay={200 + node * 120}
                />
              </Move>
            ))}
          </g>
        ))}
        <Move show={settled} delay={1000}>
          <Badge x={26} y={27} kind="good" />
          <Text x={46} y={32} bold>
            Every shard has a home
          </Text>
        </Move>
      </View>

      <View on={session === 1}>
        <defs>
          <pattern id="lines" width="11" height="11" patternUnits="userSpaceOnUse">
            <circle cx="5.5" cy="5.5" r="2.6" fill="var(--site-accent)" />
          </pattern>
        </defs>
        <Move show={session === 1 && step >= 1}>
          <rect x="20" y="14" width="440" height="275" fill="url(#lines)" />
        </Move>
        <Move
          x={289.5}
          y={151.5}
          scale={session === 1 && done ? 2.6 : session === 1 && step >= 1 ? 1 : 0}
          show={session === 1 && step >= 1}
          delay={300}
        >
          <circle r="6" fill="var(--page)" />
          <circle r="3.4" fill="var(--bad)" />
        </Move>
        <Move show={session === 1 && step >= 1} delay={500}>
          <Text x={20} y={330} size={16} bold>
            4,127 errors
          </Text>
          <Text x={460} y={330} size={16} anchor="end" color="soft">
            about 5.3 million lines
          </Text>
        </Move>
      </View>

      <View on={session === 2}>
        <path d="M20 306H460" stroke="var(--line)" strokeWidth="2" />
        {days.map(({ day, size, part }, index) => {
          const on = session === 2 && step >= 1;
          return (
            <g key={day} transform={`translate(${24 + index * 88} 0)`}>
              <Grow
                x={0}
                y={304 - 226 * part}
                w={76}
                h={226 * part}
                r={8}
                up
                on={on}
                color={part < 1 ? 'brand' : 'accent'}
                delay={index * 130}
              />
              <Move show={on} y={on ? 0 : 12} delay={450 + index * 130}>
                <Text x={38} y={294 - 226 * part} anchor="middle" bold>
                  {size}
                </Text>
              </Move>
              <Text x={38} y={332} anchor="middle" color="soft">
                {`${day} Dec`}
              </Text>
            </g>
          );
        })}
      </View>
    </Canvas>
  );
}
