import { useState } from 'react';
import { Cpu } from 'lucide-react';

interface ProjectVisualProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

function CrdtLatticeSvg({ title }: { title: string }) {
  return (
    <div
      className="relative w-full h-full flex items-center justify-center bg-[#EEF1F6] dark:bg-[#131720] overflow-hidden select-none"
      role="img"
      aria-label={title}
    >
      <svg
        viewBox="0 0 640 420"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="crdtGrid"
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              className="stroke-[#D5DBE6] dark:stroke-[#232A38]"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="640" height="420" fill="url(#crdtGrid)" />

        {/* Causal DAG edges */}
        <g fill="none" strokeWidth="1.5" className="stroke-[#7B869B] dark:stroke-[#4B566C]">
          <path d="M 104 210 C 148 210, 152 124, 198 124" />
          <path d="M 104 210 C 148 210, 152 296, 198 296" />
          <path d="M 272 124 C 318 124, 318 210, 368 210" />
          <path d="M 272 296 C 318 296, 318 210, 368 210" />
          <path d="M 272 124 L 404 124" />
          <path d="M 272 296 L 404 296" />
          <path d="M 442 210 L 534 210" className="stroke-[#2563EB]" strokeWidth="2" />
          <path d="M 476 124 C 508 124, 502 210, 534 210" />
          <path d="M 476 296 C 508 296, 502 210, 534 210" />
        </g>

        {/* Origin replica node */}
        <g>
          <rect
            x="48"
            y="186"
            width="56"
            height="48"
            rx="8"
            className="fill-white dark:fill-[#1B212E] stroke-[#2563EB]"
            strokeWidth="1.75"
          />
          <text
            x="76"
            y="214"
            textAnchor="middle"
            className="fill-[#111317] dark:fill-[#F1F3F7]"
            style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '11px' }}
          >
            r0:1
          </text>
        </g>

        {/* Branch A & B */}
        <g>
          <rect
            x="198"
            y="100"
            width="74"
            height="48"
            rx="8"
            className="fill-white dark:fill-[#1B212E] stroke-[#94A3B8] dark:stroke-[#394357]"
            strokeWidth="1.25"
          />
          <text
            x="235"
            y="128"
            textAnchor="middle"
            className="fill-[#111317] dark:fill-[#E2E8F0]"
            style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '11px' }}
          >
            ins(A,2)
          </text>

          <rect
            x="198"
            y="272"
            width="74"
            height="48"
            rx="8"
            className="fill-white dark:fill-[#1B212E] stroke-[#94A3B8] dark:stroke-[#394357]"
            strokeWidth="1.25"
          />
          <text
            x="235"
            y="300"
            textAnchor="middle"
            className="fill-[#111317] dark:fill-[#E2E8F0]"
            style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '11px' }}
          >
            ins(B,2)
          </text>
        </g>

        {/* Convergent merge node */}
        <g>
          <rect
            x="368"
            y="182"
            width="74"
            height="56"
            rx="8"
            className="fill-[#2563EB]"
          />
          <text
            x="405"
            y="207"
            textAnchor="middle"
            fill="#FFFFFF"
            style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '11px', fontWeight: 500 }}
          >
            merge
          </text>
          <text
            x="405"
            y="223"
            textAnchor="middle"
            fill="#DBEAFE"
            style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '9.5px' }}
          >
            [2, 2]
          </text>
        </g>

        {/* Secondary spans */}
        <g>
          <rect
            x="404"
            y="102"
            width="72"
            height="44"
            rx="8"
            className="fill-white dark:fill-[#1B212E] stroke-[#CBD5E1] dark:stroke-[#334155]"
            strokeWidth="1.25"
          />
          <text
            x="440"
            y="128"
            textAnchor="middle"
            className="fill-[#475569] dark:fill-[#94A3B8]"
            style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '10.5px' }}
          >
            span[3]
          </text>

          <rect
            x="404"
            y="274"
            width="72"
            height="44"
            rx="8"
            className="fill-white dark:fill-[#1B212E] stroke-[#CBD5E1] dark:stroke-[#334155]"
            strokeWidth="1.25"
          />
          <text
            x="440"
            y="300"
            textAnchor="middle"
            className="fill-[#475569] dark:fill-[#94A3B8]"
            style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '10.5px' }}
          >
            gc:ok
          </text>
        </g>

        {/* Final converged state */}
        <g>
          <rect
            x="534"
            y="186"
            width="58"
            height="48"
            rx="8"
            className="fill-white dark:fill-[#1B212E] stroke-[#2563EB]"
            strokeWidth="1.75"
          />
          <text
            x="563"
            y="214"
            textAnchor="middle"
            className="fill-[#111317] dark:fill-[#F1F3F7]"
            style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '11px' }}
          >
            S*
          </text>
        </g>

        {/* Axis labels */}
        <text
          x="48"
          y="372"
          className="fill-[#64748B] dark:fill-[#7D899E]"
          style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '10px' }}
        >
          lamport clock · causal delivery · run-length span compaction
        </text>
      </svg>
    </div>
  );
}

function GraphDiagramSvg({ title }: { title: string }) {
  return (
    <div
      className="relative w-full h-full flex items-center justify-center bg-[#EEF1F6] dark:bg-[#131720] overflow-hidden select-none"
      role="img"
      aria-label={title}
    >
      <svg
        viewBox="0 0 640 420"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g className="stroke-[#CBD5E1] dark:stroke-[#2A3242]" strokeWidth="1.25">
          <line x1="120" y1="110" x2="290" y2="90" />
          <line x1="120" y1="110" x2="220" y2="230" />
          <line x1="290" y1="90" x2="450" y2="145" />
          <line x1="220" y1="230" x2="360" y2="290" />
          <line x1="290" y1="90" x2="220" y2="230" />
          <line x1="450" y1="145" x2="520" y2="280" />
          <line x1="360" y1="290" x2="520" y2="280" />
        </g>
        <g className="stroke-[#2563EB]" strokeWidth="2">
          <line x1="120" y1="110" x2="220" y2="230" />
          <line x1="220" y1="230" x2="450" y2="145" />
          <line x1="450" y1="145" x2="520" y2="280" />
        </g>
        {[
          { x: 120, y: 110, active: true },
          { x: 290, y: 90, active: false },
          { x: 220, y: 230, active: true },
          { x: 450, y: 145, active: true },
          { x: 360, y: 290, active: false },
          { x: 520, y: 280, active: true },
        ].map((node, idx) => (
          <g key={idx}>
            <circle
              cx={node.x}
              cy={node.y}
              r={node.active ? 18 : 14}
              className={
                node.active
                  ? 'fill-[#2563EB]'
                  : 'fill-white dark:fill-[#1B212E] stroke-[#94A3B8] dark:stroke-[#475569]'
              }
              strokeWidth={node.active ? 0 : 1.5}
            />
            <text
              x={node.x}
              y={node.y + 4}
              textAnchor="middle"
              className={
                node.active
                  ? 'fill-white'
                  : 'fill-[#334155] dark:fill-[#CBD5E1]'
              }
              style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '10px' }}
            >
              v{idx}
            </text>
          </g>
        ))}
        <text
          x="48"
          y="372"
          className="fill-[#64748B] dark:fill-[#7D899E]"
          style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '10px' }}
        >
          topological ordering · critical path · dependency analysis
        </text>
      </svg>
    </div>
  );
}

export function ProjectVisual({
  src,
  alt,
  title,
  className = '',
}: ProjectVisualProps) {
  const [failed, setFailed] = useState(false);

  if (src === 'svg:crdt') {
    return <CrdtLatticeSvg title={alt || title} />;
  }
  if (src === 'svg:graph') {
    return <GraphDiagramSvg title={alt || title} />;
  }

  if (failed || !src) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center gap-3 bg-[#E9EDF4] dark:bg-[#161B25] text-[#475569] dark:text-[#94A3B8] p-6 text-center ${className}`}
      >
        <Cpu className="w-7 h-7 stroke-[1.5]" aria-hidden="true" />
        <span className="font-display text-sm font-medium text-[#111317] dark:text-[#F1F3F7]">
          {title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${className}`}
      loading="lazy"
    />
  );
}
