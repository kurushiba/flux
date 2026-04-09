export type WorkflowToken = { channel: string; topics: string[]; key: string };

export type ExecutionUpdate =
  | {
      type: 'node';
      executionId: string;
      nodeExecutionId: string;
      nodeId: string;
      nodeName: string;
      status: 'RUNNING' | 'SUCCESS' | 'FAILED';
      outputData: string | null;
      errorMessage: string | null;
    }
  | {
      type: 'execution';
      executionId: string;
      status: 'SUCCESS' | 'FAILED';
    };

export type ExecutionStatus = 'RUNNING' | 'SUCCESS' | 'FAILED';

export class WorkflowExecution {
  id!: string;
  workflowId!: string;
  status!: ExecutionStatus;
  startedAt!: string;
  finishedAt!: string | null;

  constructor(
    data: Omit<
      WorkflowExecution,
      'formattedStartedAt' | 'formattedFinishedAt' | 'duration'
    >,
  ) {
    Object.assign(this, data);
  }

  get formattedStartedAt(): string {
    return new Date(this.startedAt).toLocaleString('ja-Ja');
  }

  get formattedFinishedAt(): string | null {
    return this.finishedAt
      ? new Date(this.finishedAt).toLocaleString('ja-Ja')
      : null;
  }

  get duration(): string | null {
    if (!this.finishedAt) return null;
    const ms =
      new Date(this.finishedAt).getTime() - new Date(this.startedAt).getTime();
    if (ms < 1000) return `${ms}ms`;
    return `${(ms / 1000).toFixed(1)}s`;
  }
}
