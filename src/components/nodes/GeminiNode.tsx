import type { NodeProps } from '@xyflow/react';
import BaseWorkflowNode from './BaseWorkflowNode';

const NODE_COLOR = '#a78bfa';

const ICON = (
  <svg className="node-header-icon" viewBox="0 0 14 14" fill="currentColor">
    <path d="M7 1 L9 6 L14 7 L9 8 L7 13 L5 8 L0 7 L5 6 Z" opacity="0.6" />
  </svg>
);

export default function GeminiNode({ data, selected }: NodeProps) {
  return (
    <BaseWorkflowNode
      nodeColor={NODE_COLOR}
      selected={selected}
      title="Gemini"
      icon={ICON}
      label={String(data.label ?? 'Gemini')}
      status={data.status as string}
    />
  );
}
