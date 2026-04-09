import type { CredentialType } from '../../modules/credentials/credential.entity';
import type { ExecutionStatus } from '../../modules/workflow-executions/workflow-execution.entity';
import './index.css';

interface Props {
  type: CredentialType | ExecutionStatus;
}

const badgeClass: { [key: string]: string } = {
  OPENAI: 'badge badge-accent',
  ANTHROPIC: 'badge badge-primary',
  GEMINI: 'badge badge-geminit',
  SUCCESS: 'badge badge-success',
  FAILED: 'badge badge-error',
  RUNNING: 'badge badge-running',
};

export default function StatusBadge({ type }: Props) {
  return (
    <span className={badgeClass[type] ?? 'badge badge-muted'}>{type}</span>
  );
}
