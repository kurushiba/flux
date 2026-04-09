import { useState } from 'react';
import type { Workflow } from '../../modules/workflows/workflow.entity';
import { useNavigate } from 'react-router-dom';

interface Props {
  workflow: Workflow;
  isLoading: boolean;
  onSave: (name: string) => Promise<void>;
  onExecute: () => void;
}

export default function EditorHeader({
  workflow,
  isLoading,
  onSave,
  onExecute,
}: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(workflow.name);
  const navigate = useNavigate();

  return (
    <div className="editor-header">
      <div className="editor-header-left">
        <button className="btn-ghost btn-sm">← Workflows</button>

        <span className="editor-divider" />

        {isEditing ? (
          <input
            className="editor-name-input"
            defaultValue="Slack Notification Bot"
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => setIsEditing(false)}
          />
        ) : (
          <span
            className="editor-name"
            title="Click to rename"
            onClick={() => setIsEditing(true)}
          >
            {workflow.name}
          </span>
        )}
      </div>

      <div className="editor-header-right">
        <button
          className="btn-ghost btn-sm"
          onClick={() => navigate(`/workflows/${workflow.id}/executions`)}
        >
          History
        </button>

        <button className="btn-secondary btn-sm" onClick={onExecute}>
          ▶ Run
        </button>

        <button
          className="btn-primary btn-sm"
          onClick={() => onSave(name)}
          disabled={isLoading}
        >
          Save
        </button>
      </div>
    </div>
  );
}
