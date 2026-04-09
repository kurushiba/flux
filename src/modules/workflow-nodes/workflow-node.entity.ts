export type NodeType =
  | 'INITIAL'
  | 'HTTP_REQUEST'
  | 'OPENAI'
  | 'ANTHROPIC'
  | 'GEMINI'
  | 'DISCORD'
  | 'SLACK';

export class WorkflowNode {
  id!: string;
  workflowId!: string;
  type!: NodeType;
  label!: string;
  positionX!: number;
  positionY!: number;
  parameters!: string | null;
  credentialId!: string | null;

  constructor(data: WorkflowNode) {
    Object.assign(this, data);
  }
}

export const NODE_MAP: Record<NodeType, { label: string; color: string }> = {
  INITIAL: { label: 'Initial', color: '#4a4965' },
  HTTP_REQUEST: { label: 'HTTP Request', color: '#60a5fa' },
  OPENAI: { label: 'OpenAI', color: '#a78bfa' },
  ANTHROPIC: { label: 'Anthropic', color: '#a78bfa' },
  GEMINI: { label: 'Gemini', color: '#a78bfa' },
  DISCORD: { label: 'Discord', color: '#34d399' },
  SLACK: { label: 'Slack', color: '#34d399' },
};

export interface NodeData extends Record<string, unknown> {
  label: string;
  type: NodeType;
  credentialId: string | null;
  status?: string;
  parameters?: Record<string, string>;
}
