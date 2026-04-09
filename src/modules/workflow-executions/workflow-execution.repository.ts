import api from '../../lib/api';
import {
  WorkflowExecution,
  type WorkflowToken,
} from './workflow-execution.entity';

export const WorkflowExecutionRepository = {
  async getRealtimeToken(executionId: string): Promise<WorkflowToken> {
    const result = await api.get(`/executions/${executionId}/realtime-token`);
    return result.data.token;
  },
  async getAll(workflowId: string): Promise<WorkflowExecution[]> {
    const result = await api.get(`/workflows/${workflowId}/executions`);
    return result.data.map(
      (execution: WorkflowExecution) => new WorkflowExecution(execution),
    );
  },
};
