import type { NodeProps } from '@xyflow/react';
import BaseWorkflowNode from './BaseWorkflowNode';

const NODE_COLOR = '#4a4965';

const ICON = (
  <svg className="node-header-icon" viewBox="0 0 14 14" fill="currentColor">
    <circle cx="7" cy="7" r="5" />
  </svg>
);

export default function InitialNode({ data, selected }: NodeProps) {
  return (
    <BaseWorkflowNode
      nodeColor={NODE_COLOR}
      selected={selected}
      title="Start"
      icon={ICON}
      label={String(data.label ?? 'Start')}
      hasTargetHandle={false}
      status={data.status as string}
    />
  );
}
