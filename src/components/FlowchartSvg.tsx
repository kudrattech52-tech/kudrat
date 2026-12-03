import React from 'react';
import { FlowchartNodeDef } from '../data/flowchartsData';

interface FlowchartSvgProps {
  nodes: FlowchartNodeDef[];
  className?: string;
  zoom?: number;
}

export const FlowchartSvg: React.FC<FlowchartSvgProps> = ({ nodes, className = '', zoom = 1 }) => {
  const nodeWidth = 200;
  const nodeHeight = 54;
  const verticalSpacing = 72;
  const startX = 250;
  const startY = 40;

  // Compute positions for a clean vertical or branched flow
  const nodePositions: Record<string, { x: number; y: number; width: number; height: number }> = {};
  
  let currentY = startY;
  
  nodes.forEach((node, idx) => {
    // Check if branched (e.g. 4a vs 4b)
    if (node.id.endsWith('a')) {
      nodePositions[node.id] = { x: startX - 110, y: currentY, width: 170, height: nodeHeight };
    } else if (node.id.endsWith('b') && nodes.some(n => n.id === node.id.replace('b', 'a'))) {
      nodePositions[node.id] = { x: startX + 110, y: currentY, width: 170, height: nodeHeight };
      currentY += verticalSpacing + 20;
    } else if (node.id.endsWith('c')) {
      nodePositions[node.id] = { x: startX + 180, y: currentY - verticalSpacing - 10, width: 150, height: nodeHeight };
    } else {
      nodePositions[node.id] = { x: startX, y: currentY, width: node.type === 'diamond' ? 190 : nodeWidth, height: node.type === 'diamond' ? 64 : nodeHeight };
      currentY += verticalSpacing;
    }
  });

  const totalHeight = Math.max(currentY + 50, 480);
  const totalWidth = 500;

  return (
    <div className={`overflow-x-auto p-4 flex justify-center bg-slate-900 rounded-xl border border-slate-800 ${className}`}>
      <svg
        viewBox={`0 0 ${totalWidth} ${totalHeight}`}
        style={{ width: `${totalWidth * zoom}px`, maxWidth: '100%', height: 'auto' }}
        className="transition-all duration-300"
      >
        <defs>
          <marker
            id="arrowhead"
            markerWidth="8"
            markerHeight="6"
            refX="7"
            refY="3"
            orient="auto"
          >
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
          <linearGradient id="grad-start" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>
          <linearGradient id="grad-input" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0891b2" />
            <stop offset="100%" stopColor="#0e7490" />
          </linearGradient>
          <linearGradient id="grad-process" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#6d28d9" />
          </linearGradient>
          <linearGradient id="grad-diamond" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
          <linearGradient id="grad-stop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#dc2626" />
            <stop offset="100%" stopColor="#b91c1c" />
          </linearGradient>
        </defs>

        {/* Draw connectors first so shapes sit on top */}
        {nodes.map(node => {
          const pos = nodePositions[node.id];
          if (!pos) return null;

          if (node.next) {
            const nextPos = nodePositions[node.next];
            if (nextPos) {
              return (
                <path
                  key={`line-${node.id}-${node.next}`}
                  d={`M ${pos.x} ${pos.y + pos.height / 2} L ${nextPos.x} ${nextPos.y - nextPos.height / 2}`}
                  stroke="#64748b"
                  strokeWidth="2"
                  fill="none"
                  markerEnd="url(#arrowhead)"
                />
              );
            }
          }

          if (node.yesNext) {
            const yesPos = nodePositions[node.yesNext];
            if (yesPos) {
              const midY = (pos.y + yesPos.y) / 2;
              return (
                <g key={`yes-${node.id}`}>
                  <path
                    d={`M ${pos.x - pos.width / 2} ${pos.y} L ${yesPos.x} ${pos.y} L ${yesPos.x} ${yesPos.y - yesPos.height / 2}`}
                    stroke="#10b981"
                    strokeWidth="2"
                    fill="none"
                    markerEnd="url(#arrowhead)"
                  />
                  <rect x={(pos.x - pos.width / 2 + yesPos.x) / 2 - 16} y={pos.y - 12} width="32" height="18" rx="4" fill="#064e3b" />
                  <text x={(pos.x - pos.width / 2 + yesPos.x) / 2} y={pos.y + 1} fill="#34d399" fontSize="10" fontWeight="bold" textAnchor="middle">
                    YES
                  </text>
                </g>
              );
            }
          }

          if (node.noNext) {
            const noPos = nodePositions[node.noNext];
            if (noPos) {
              return (
                <g key={`no-${node.id}`}>
                  <path
                    d={`M ${pos.x + pos.width / 2} ${pos.y} L ${noPos.x} ${pos.y} L ${noPos.x} ${noPos.y - noPos.height / 2}`}
                    stroke="#ef4444"
                    strokeWidth="2"
                    fill="none"
                    markerEnd="url(#arrowhead)"
                  />
                  <rect x={(pos.x + pos.width / 2 + noPos.x) / 2 - 14} y={pos.y - 12} width="28" height="18" rx="4" fill="#7f1d1d" />
                  <text x={(pos.x + pos.width / 2 + noPos.x) / 2} y={pos.y + 1} fill="#f87171" fontSize="10" fontWeight="bold" textAnchor="middle">
                    NO
                  </text>
                </g>
              );
            }
          }

          return null;
        })}

        {/* Draw Nodes */}
        {nodes.map(node => {
          const pos = nodePositions[node.id];
          if (!pos) return null;

          const cx = pos.x;
          const cy = pos.y;
          const w = pos.width;
          const h = pos.height;

          let shapeSvg = null;

          if (node.type === 'oval') {
            const fillGrad = node.role === 'stop' ? 'url(#grad-stop)' : 'url(#grad-start)';
            shapeSvg = (
              <rect
                x={cx - w / 2}
                y={cy - h / 2}
                width={w}
                height={h}
                rx={h / 2}
                ry={h / 2}
                fill={fillGrad}
                stroke="#60a5fa"
                strokeWidth="1.5"
                filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))"
              />
            );
          } else if (node.type === 'parallelogram') {
            const skew = 18;
            const pts = `
              ${cx - w / 2 + skew},${cy - h / 2} 
              ${cx + w / 2},${cy - h / 2} 
              ${cx + w / 2 - skew},${cy + h / 2} 
              ${cx - w / 2},${cy + h / 2}
            `;
            shapeSvg = (
              <polygon
                points={pts}
                fill="url(#grad-input)"
                stroke="#38bdf8"
                strokeWidth="1.5"
                filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))"
              />
            );
          } else if (node.type === 'diamond') {
            const pts = `
              ${cx},${cy - h / 2} 
              ${cx + w / 2},${cy} 
              ${cx},${cy + h / 2} 
              ${cx - w / 2},${cy}
            `;
            shapeSvg = (
              <polygon
                points={pts}
                fill="url(#grad-diamond)"
                stroke="#fbbf24"
                strokeWidth="1.5"
                filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))"
              />
            );
          } else {
            // Rectangle for process
            shapeSvg = (
              <rect
                x={cx - w / 2}
                y={cy - h / 2}
                width={w}
                height={h}
                rx="6"
                fill="url(#grad-process)"
                stroke="#a78bfa"
                strokeWidth="1.5"
                filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))"
              />
            );
          }

          return (
            <g key={node.id} className="cursor-pointer group">
              {shapeSvg}
              <text
                x={cx}
                y={cy + (node.text.includes('\n') ? -4 : 4)}
                textAnchor="middle"
                fill="#ffffff"
                fontSize={node.type === 'diamond' ? '11' : '12'}
                fontWeight="600"
                className="select-none font-mono"
              >
                {node.text.split('\n').map((line, i) => (
                  <tspan key={i} x={cx} dy={i > 0 ? 14 : 0}>
                    {line}
                  </tspan>
                ))}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
