import type { NodeProps } from '@xyflow/react';
import BaseWorkflowNode from './BaseWorkflowNode';

const NODE_COLOR = '#34d399';

const ICON = (
  <svg className="node-header-icon" viewBox="0 0 14 14" fill="currentColor">
    <rect x="2" y="5.5" width="4" height="4" rx="1" opacity="0.4" />
    <rect x="8" y="5.5" width="4" height="4" rx="1" opacity="0.4" />
    <rect x="5.5" y="2" width="3" height="3" rx="1" />
    <rect x="5.5" y="9" width="3" height="3" rx="1" />
  </svg>
);

export default function SlackNode({ data, selected }: NodeProps) {
  return (
    <BaseWorkflowNode
      nodeColor={NODE_COLOR}
      selected={selected}
      title="Slack"
      icon={ICON}
      label={String(data.label ?? 'Slack')}
      status={data.status as string}
    />
  );
}
