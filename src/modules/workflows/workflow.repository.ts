import api from '../../lib/api';
import type { WorkflowEdge } from '../workflow-edges/workflow-edge.entity';
import type { WorkflowNode } from '../workflow-nodes/workflow-node.entity';
import { Workflow } from './workflow.entity';

export const workflowRepository = {
  async getAll(): Promise<Workflow[]> {
    const result = await api.get('/workflows');
    return result.data.map((w: Workflow) => new Workflow(w));
  },
  async getById(id: string): Promise<Workflow> {
    const result = await api.get(`/workflows/${id}`);
    return new Workflow(result.data);
  },
  async create(name: string): Promise<Workflow> {
    const result = await api.post('/workflows', { name });
    return new Workflow(result.data);
  },
  async delete(id: string): Promise<void> {
    await api.delete(`/workflows/${id}`);
  },
  async update(
    id: string,
    data: { name?: string; nodes?: WorkflowNode[]; edges?: WorkflowEdge[] },
  ): Promise<Workflow> {
    const result = await api.patch(`/workflows/${id}`, data);
    return new Workflow(result.data);
  },
  async execute(id: string): Promise<{ executionId: string }> {
    const result = await api.post(`/workflows/${id}/execute`);
    return result.data;
  },
};
