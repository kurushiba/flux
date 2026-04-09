import type { AppNode } from '.';
import type { Credential } from '../../modules/credentials/credential.entity';
import type { NodeData } from '../../modules/workflow-nodes/workflow-node.entity';

interface Props {
  node: AppNode | null;
  credentials: Credential[];
  onUpdate: (nodeId: string, data: Partial<NodeData>) => void;
  onClose: () => void;
  onDelete: (nodeId: string) => void;
}

export default function NodeConfigPanel({
  node,
  credentials,
  onUpdate,
  onClose,
  onDelete,
}: Props) {
  if (!node) return null;

  const params = node.data.parameters;

  const setParams = (key: string, value: string) => {
    onUpdate(node.id, { parameters: { ...params, [key]: value } });
  };

  const aiCredentials = credentials.filter(
    (credential) => credential.type === node.data.type,
  );

  return (
    <div className="node-config-panel visible">
      <>
        <div className="config-panel-header">
          <h3 className="config-panel-title">{node.data.label}</h3>
          <div style={{ display: 'flex', gap: 6 }}>
            {node.data.type !== 'INITIAL' && (
              <button
                className="btn-danger btn-sm"
                onClick={() => onDelete(node.id)}
              >
                Delete
              </button>
            )}
            <button className="btn-ghost btn-sm" onClick={onClose}>
              ✕
            </button>
          </div>
        </div>

        <div className="config-panel-body">
          <div className="form-group">
            <label className="form-label">Label</label>
            <input
              className="form-input"
              type="text"
              value={node.data.label}
              onChange={(e) => onUpdate(node.id, { label: e.target.value })}
            />
          </div>

          {node.data.type === 'HTTP_REQUEST' && (
            <>
              <div className="form-group">
                <label className="form-label">Method</label>
                <select
                  className="form-select"
                  value={params?.method ?? ''}
                  onChange={(e) => setParams('method', e.target.value)}
                >
                  <option value="GET">GET</option>
                  <option value="POST">POST</option>
                  <option value="PUT">PUT</option>
                  <option value="PATCH">PATCH</option>
                  <option value="DELETE">DELETE</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">URL</label>
                <input
                  className="form-input"
                  type="text"
                  placeholder="https://api.example.com/{{data}}"
                  value={params?.url ?? ''}
                  onChange={(e) => setParams('url', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Body (JSON / Handlebars)</label>
                <textarea
                  className="form-control"
                  placeholder={'{"key": "{{value}}"}'}
                  rows={4}
                  value={params?.body ?? ''}
                  onChange={(e) => setParams('body', e.target.value)}
                />
              </div>
            </>
          )}

          {(node.data.type === 'OPENAI' ||
            node.data.type === 'ANTHROPIC' ||
            node.data.type === 'GEMINI') && (
            <>
              <div className="form-group">
                <label className="form-label">Credential</label>
                <select
                  className="form-select"
                  value={node.data.credentialId ?? ''}
                  onChange={(e) =>
                    onUpdate(node.id, { credentialId: e.target.value })
                  }
                >
                  <option value="">-- Select credential --</option>
                  {aiCredentials.map((credential) => (
                    <option key={credential.id} value={credential.id}>
                      {credential.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Model</label>
                <select
                  className="form-select"
                  value={params?.model ?? ''}
                  onChange={(e) => setParams('model', e.target.value)}
                >
                  <option value="">-- Select model --</option>
                  {node.data.type === 'OPENAI' && (
                    <option value="gpt-5.4-nano">gpt-5.4-nano</option>
                  )}
                  {node.data.type === 'ANTHROPIC' && (
                    <option value="claude-3-haiku-20240307">
                      claude-3-haiku-20240307
                    </option>
                  )}
                  {node.data.type === 'GEMINI' && (
                    <option value="gemini-2.5-flash-lite">
                      gemini-2.5-flash-lite
                    </option>
                  )}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Prompt</label>
                <textarea
                  className="form-control"
                  placeholder="Use {{previousOutput}} for previous node result"
                  rows={5}
                  value={params?.prompt ?? ''}
                  onChange={(e) => setParams('prompt', e.target.value)}
                />
              </div>
            </>
          )}

          {(node.data.type === 'DISCORD' || node.data.type === 'SLACK') && (
            <>
              <div className="form-group">
                <label className="form-label">Webhook URL</label>
                <input
                  className="form-input"
                  type="text"
                  placeholder="https://hooks.discord.com/…"
                  value={params?.webhookUrl ?? ''}
                  onChange={(e) => setParams('webhookUrl', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea
                  className="form-control"
                  placeholder="{{previousOutput}}"
                  rows={4}
                  value={params?.message ?? ''}
                  onChange={(e) => setParams('message', e.target.value)}
                />
              </div>
            </>
          )}
        </div>
      </>
    </div>
  );
}
