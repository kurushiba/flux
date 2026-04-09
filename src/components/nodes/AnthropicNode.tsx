import type { NodeProps } from '@xyflow/react';
import BaseWorkflowNode from './BaseWorkflowNode';

const NODE_COLOR = '#a78bfa';

const ICON = (
  <svg className="node-header-icon" viewBox="0 0 14 14" fill="currentColor">
    <polygon points="7,1 13,12 1,12" opacity="0.4" />
    <polygon points="7,4 11,11 3,11" />
  </svg>
);

export default function AnthropicNode({ data, selected }: NodeProps) {
  return (
    <BaseWorkflowNode
      nodeColor={NODE_COLOR}
      selected={selected}
      title="Anthropic"
      icon={ICON}
      label={String(data.label ?? 'Anthropic')}
      status={data.status as string}
    />
  );
}
