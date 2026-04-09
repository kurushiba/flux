import type { Edge } from '@xyflow/react';
import type { WorkflowEdge } from './workflow-edge.entity';

export const fromRFEdge = (edge: Edge): WorkflowEdge => {
  return {
    id: edge.id,
    workflowId: '',
    sourceNodeId: edge.source,
    targetNodeId: edge.target,
  } as WorkflowEdge;
};

export const toRFEdge = (edge: WorkflowEdge): Edge => {
  return { id: edge.id, source: edge.sourceNodeId, target: edge.targetNodeId };
};
