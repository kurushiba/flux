import {
  NODE_MAP,
  type NodeType,
} from '../../modules/workflow-nodes/workflow-node.entity';

export default function NodePalette() {
  const onDragStart = (event: React.DragEvent, type: NodeType) => {
    event.dataTransfer.setData('nodeType', type);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="node-palette">
      <div className="palette-section">
        <h4 className="palette-section-title">Actions</h4>
        {Object.entries(NODE_MAP)
          .filter(([type]) => type !== 'INITIAL')
          .map(([type, { label, color }]) => (
            <div
              key={type}
              className="palette-item"
              style={{ '--node-color': color } as React.CSSProperties}
              onDragStart={(e) => onDragStart(e, type as NodeType)}
              draggable
            >
              <div className="palette-item-dot" />
              {label}
            </div>
          ))}
      </div>
    </div>
  );
}
