import type { NodeProps } from '@xyflow/react';
import BaseWorkflowNode from './BaseWorkflowNode';

const NODE_COLOR = '#60a5fa';

const ICON = (
  <svg className="node-header-icon" viewBox="0 0 14 14" fill="currentColor">
    <circle cx="4" cy="7" r="2.5" opacity="0.4" />
    <circle cx="10" cy="7" r="2.5" opacity="0.4" />
    <line
      x1="6.5"
      y1="7"
      x2="7.5"
      y2="7"
      stroke="currentColor"
      strokeWidth="2"
    />
  </svg>
);

export default function HttpRequestNode({ data, selected }: NodeProps) {
  return (
    <BaseWorkflowNode
      nodeColor={NODE_COLOR}
      selected={selected}
      title="HTTP Request"
      icon={ICON}
      label={String(data.label ?? 'HTTP Request')}
      status={data.status as string}
    />
  );
}
