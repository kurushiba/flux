import { Handle, Position } from '@xyflow/react';

interface Props {
  nodeColor: string;
  selected: boolean;
  title: string;
  icon: React.ReactNode;
  label: string;
  prefix?: string;
  hasTargetHandle?: boolean;
  status?: string;
}

export default function BaseWorkflowNode({
  nodeColor,
  selected,
  title,
  icon,
  label,
  prefix,
  hasTargetHandle = true,
  status,
}: Props) {
  const getStatusOverlay = () => {
    if (!status) return null;
    if (status === 'RUNNING') {
      return (
        <div className="node-exec-overlay">
          <span className="node-exec-ping" />
          <div className="node-exec-spinner" />
        </div>
      );
    }

    if (status === 'SUCCESS') {
      return <div className="node-exec-badge node-exec-badge--success">✓</div>;
    }

    if (status === 'FAILED') {
      return <div className="node-exec-badge node-exec-badge--failed">✗</div>;
    }

    return null;
  };

  return (
    <div
      className={`workflow-node ${selected ? 'selected' : ''}`}
      style={{ '--node-color': nodeColor } as React.CSSProperties}
    >
      {hasTargetHandle && <Handle type="target" position={Position.Left} />}
      <div className="node-header">
        <div className="node-header-left">
          {icon}
          {title}
        </div>
      </div>
      <div className="node-body">
        {prefix && (
          <span style={{ opacity: 0.7, marginRight: 6, fontSize: 11 }}>
            {prefix}
          </span>
        )}
        {label}
      </div>
      <Handle type="source" position={Position.Right} />
      {getStatusOverlay()}
    </div>
  );
}
