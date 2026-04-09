import type { NodeProps } from '@xyflow/react';
import BaseWorkflowNode from './BaseWorkflowNode';

const NODE_COLOR = '#a78bfa';

const ICON = (
  <svg className="node-header-icon" viewBox="0 0 14 14" fill="currentColor">
    <path
      d="M7 1.5a5.5 5.5 0 0 1 3.89 9.39L7 14l-3.89-3.11A5.5 5.5 0 0 1 7 1.5z"
      opacity="0.4"
    />
    <circle cx="7" cy="7" r="2" />
  </svg>
);

export default function OpenAINode({ data, selected }: NodeProps) {
  return (
    <BaseWorkflowNode
      nodeColor={NODE_COLOR}
      selected={selected}
      title="OpenAI"
      icon={ICON}
      label={String(data.label ?? 'OpenAI')}
      status={data.status as string}
    />
  );
}
