import { useState } from 'react';
import type {
  Credential,
  CredentialType,
} from '../../modules/credentials/credential.entity';
import './index.css';

interface Props {
  title: string;
  editingCredential: Credential | null;
  onClose: () => void;
  onSubmit: (
    name: string,
    type: CredentialType,
    apiKey: string,
  ) => Promise<void>;
}

export default function Modal({
  title,
  editingCredential,
  onClose,
  onSubmit,
}: Props) {
  const [name, setName] = useState(editingCredential?.name ?? '');
  const [type, setType] = useState<CredentialType>(
    editingCredential?.type ?? 'OPENAI',
  );
  const [apiKey, setApiKey] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await onSubmit(name, type, apiKey);
    setIsLoading(false);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{title}</h2>

          <button className="modal-close" onClick={onClose}>
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              width="16"
              height="16"
            >
              <path d="M3 3l10 10M13 3L3 13" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="modal-body">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Name</label>
              <input
                className="form-input"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Type</label>
              <select
                className="form-select"
                value={type}
                onChange={(e) => setType(e.target.value as CredentialType)}
              >
                <option value="OPENAI">OPENAI</option>
                <option value="ANTHROPIC">ANTHROPIC</option>
                <option value="GEMINI">GEMINI</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">API Key</label>
              <input
                className="form-input"
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder={
                  editingCredential
                    ? '変更しない場合は空のまま保存してください'
                    : ''
                }
              />
            </div>

            <div className="modal-footer">
              <button type="button" className="btn-ghost">
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary"
                disabled={
                  editingCredential
                    ? !name || !type || isLoading
                    : !name || !type || !apiKey || isLoading
                }
              >
                Save Credential
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
