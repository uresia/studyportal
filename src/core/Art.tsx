export function Art({ id }: { id: string }) {
  const ink = "#252339",
    ivory = "#fffdf6",
    purple = "#a991ff",
    blue = "#75bcff",
    yellow = "#ffce49",
    pink = "#ff92b4",
    mint = "#62dfbd";
  function cells(colors: string[], y: number, labels = "", w = 18, x = 6) {
    return (
      <g>
        {colors.map((c, i) => (
          <g key={i} transform={`translate(${x + i * w} ${y})`}>
            <rect x="0" y="2" width={w} height="19" rx="2.5" fill={ink} />
            <rect width={w} height="19" rx="2.5" fill={c} />
            <text
              x={w / 2}
              y="14"
              textAnchor="middle"
              stroke="none"
              fontSize="13"
              fontWeight="850"
              fill={ink}
            >
              {labels[i]}
            </text>
          </g>
        ))}
      </g>
    );
  }
  const art: Record<string, React.ReactNode> = {
    arrays: (
      <g transform="rotate(-5 48 28)">
        {cells([ivory, purple, ivory, purple], 15, "3142", 19, 4)}
        <path d="M8 10 5 4m10 6 1-5M72 41l1 6m5-7 5 4" />
        <path d="M30 40q8 3 15 0M38 41l-1 6" />
      </g>
    ),
    pointers: (
      <g transform="rotate(2 45 23)">
        {cells([yellow, ivory, ivory, yellow], 20, "", 17, 9)}
        <path
          d="M3 4h15v10m-5-5 5 6 5-6M86 4H69v10m-5-5 5 6 5-6"
          strokeWidth="2.6"
        />
        <path d="M31 46q13 2 23 0" />
      </g>
    ),
    stack: (
      <g transform="translate(6 0) rotate(-6 35 26)">
        {[blue, ivory, blue].map((c, i) => (
          <g key={i} transform={`translate(0 ${22 - i * 10})`}>
            <path d="m7 14 27-11 27 11v3L34 28 7 17Z" fill={ink} />
            <path d="m7 14 27-11 27 11-27 11Z" fill={c} />
          </g>
        ))}
        <path d="M68 9v22m-5-6 5 7 6-7M5 6l4 5m-9 2 6 2" />
      </g>
    ),
    binary: (
      <g transform="rotate(-4 40 23)">
        {cells([ivory, pink, ivory, pink], 14, "", 16, 3)}
        <path d="m58 31 16 16 5-6-17-13" fill={pink} />
        <circle cx="48" cy="21" r="16" fill={pink} />
        <circle cx="48" cy="21" r="12" fill={ivory} />
        <path d="m43 21 4 4 6-8M70 8l3-6m2 11 6-3" />
      </g>
    ),
    window: (
      <g transform="rotate(-3 44 26)">
        {cells([ivory, mint, mint, mint, ivory], 16, "", 15, 4)}
        <rect
          x="16"
          y="11"
          width="51"
          height="31"
          rx="5"
          fill="none"
          strokeDasharray="4 4"
        />
        <path d="M40 5h19m-5-4 6 4-6 4" />
      </g>
    ),
    linked: (
      <g>
        {[
          [11, 33],
          [42, 14],
          [73, 32],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y + 2} r="10" fill={ink} />
            <circle cx={x} cy={y} r="10" fill={[ivory, "#ffa963", ivory][i]} />
            <circle cx={x} cy={y} r="2" fill={ink} />
          </g>
        ))}
        <path d="M16 20q4-8 13-8l-5-4m5 4-5 4M56 13q10 0 15 6m-1-6 1 6-7 1" />
      </g>
    ),
    trees: (
      <g transform="rotate(4 42 24)">
        <path d="M20 33V24H64V33M42 10V24" />
        {[
          [42, 11],
          [20, 38],
          [64, 38],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="9" fill={i === 1 ? ivory : purple} />
        ))}
        <path d="m26 7-4-4m38 6 5-6m-4 12 7-2" />
      </g>
    ),
    prefix: (
      <g>
        {cells([blue, ivory, yellow, ivory], 18, "1234")}
        <path d="M8 13V7H56V13M61 8h15m-5-4 5 4-5 4" />
      </g>
    ),
    graphs: (
      <g>
        <path d="M15 21 46 9 70 38 29 41Z M15 21 70 38M46 9 29 41" />
        {[
          [15, 21],
          [46, 9],
          [70, 38],
          [29, 41],
        ].map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="7"
            fill={[yellow, ivory, mint, pink][i]}
          />
        ))}
      </g>
    ),
    recursion: (
      <g>
        <rect x="10" y="5" width="56" height="40" rx="6" fill={ivory} />
        <rect x="18" y="11" width="40" height="28" rx="5" fill={pink} />
        <rect x="26" y="17" width="24" height="16" rx="3" fill={ivory} />
        <path d="M71 21q8 6 4 17m-4-6 3 7 7-4" />
      </g>
    ),
    heap: (
      <g>
        {[32, 24, 17, 11].map((h, i) => (
          <rect
            key={i}
            x={9 + 18 * i}
            y={44 - h}
            width="14"
            height={h}
            rx="3"
            fill={[blue, mint, yellow, pink][i]}
          />
        ))}
        <path d="M32 6 72 20l-4-7m4 7-8 2" />
      </g>
    ),
    greedy: (
      <g>
        {[10, 38, 20].map((x, i) => (
          <rect
            key={i}
            x={x}
            y={5 + i * 14}
            width={37}
            height="10"
            rx="4"
            fill={[mint, yellow, ivory][i]}
          />
        ))}
      </g>
    ),
    dp: (
      <g>
        {[4, 18, 32].map((y, i) => (
          <g key={i}>
            {[14, 31, 48].map((x, j) => (
              <rect
                key={x}
                x={x}
                y={y}
                width="17"
                height="14"
                rx="2"
                fill={i === j ? purple : ivory}
              />
            ))}
          </g>
        ))}
        <path d="M72 10h12m-6-5v10" />
      </g>
    ),
    tries: (
      <g>
        <path d="M19 32 43 12 66 31" />
        {cells([yellow], 3, "a", 20, 33)}
        {cells([ivory], 28, "s", 20, 8)}
        {cells([ivory], 28, "t", 20, 56)}
      </g>
    ),
    backtrack: (
      <g>
        <path d="M10 41h17V9h39M27 24h20v15h12M60 3l7 6-7 6" strokeWidth="3" />
        <path d="m65 33 12 12m0-12L65 45" stroke="#e35451" strokeWidth="4" />
        <circle fill={mint} cx="10" cy="41" r="7" />
      </g>
    ),
    bigo: (
      <g>
        <path d="M12 4v40h64M18 38Q54 35 63 5" />
        <path d="M18 38 71 12" stroke="#7d51fc" strokeWidth="4" />
      </g>
    ),
    nulls: (
      <g transform="rotate(-6 42 25)">
        {cells([ivory, pink, ivory], 16, "1?3", 22, 9)}
        <path d="M35 9 32 4M47 9l3-5" />
      </g>
    ),
    groups: (
      <g>
        <path d="M9 6h43L37 25v14l-11 6V25Z" fill={blue} />
        <path d="M19 11h17" />
        {[0, 1, 2].map((i) => (
          <rect
            key={i}
            x="54"
            y={13 + 11 * i}
            height="8"
            width={30 - 7 * i}
            rx="3"
            fill={i === 1 ? yellow : ivory}
          />
        ))}
      </g>
    ),
    cte: (
      <g transform="rotate(4 43 27)">
        <rect x="12" y="4" width="48" height="33" rx="4" fill={mint} />
        <path d="M12 14h48M21 24h24" />
        <rect x="29" y="15" width="48" height="33" rx="4" fill={ivory} />
        <path d="M29 25h48M46 25v23M29 36h48" />
      </g>
    ),
    rank: (
      <g>
        {[21, 34, 13].map((h, i) => (
          <g key={i}>
            <rect
              x={10 + 22 * i}
              y={47 - h}
              width="22"
              height={h}
              fill={[ivory, yellow, pink][i]}
            />
            <text
              textAnchor="middle"
              x={21 + 22 * i}
              y={44 - h}
              fontSize="12"
              fontWeight="900"
              fill={ink}
              stroke="none"
            >
              {[2, 1, 3][i]}
            </text>
          </g>
        ))}
      </g>
    ),
    plans: (
      <g>
        <path d="M14 12v26c0 14 49 14 49 0V12" fill={purple} />
        <ellipse cx="38.5" cy="12" rx="24.5" ry="9" fill={ivory} />
        <path d="M14 25c0 14 49 14 49 0" />
        <circle cx="63" cy="33" r="13" fill={mint} />
        <path d="m57 33 4 5 8-10" />
      </g>
    ),
    join: (
      <g>
        <circle cx="31" cy="25" r="20" fill={pink} />
        <circle cx="53" cy="25" r="20" fill={ivory} />
        <path d="M42 8a20 20 0 0 1 0 34 20 20 0 0 1 0-34" fill={purple} />
      </g>
    ),
  };
  return (
    <svg
      aria-hidden="true"
      fill="none"
      viewBox="-2 -2 92 55"
      stroke={ink}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="art"
    >
      {art[id] || (
        <g transform="rotate(-6 45 26)">
          <rect x="13" y="6" width="54" height="38" rx="4" fill={ivory} />
          <path d="M13 17h54M13 29h54M30 17v27M48 17v27" />
          <path d="M13 17V9q0-3 4-3h46q4 0 4 3v8Z" fill={purple} />
          <path d="M73 7l4-6m0 12 6-2" />
        </g>
      )}
    </svg>
  );
}
