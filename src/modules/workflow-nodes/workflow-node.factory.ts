import type { AppNode } from '../../pages/WorkflowEditor';
import type { WorkflowNode } from './workflow-node.entity';

export const toRFNode = (node: WorkflowNode): AppNode => {
  return {
    id: node.id,
    type: node.type,
    position: { x: node.positionX, y: node.positionY },
    data: {
      label: node.label,
      type: node.type,
      parameters: node.parameters ? JSON.parse(node.parameters) : {},
      credentialId: node.credentialId,
    },
  };
};

export const fromRFNode = (node: AppNode): WorkflowNode => {
  return {
    id: node.id,
    workflowId: '',
    type: node.data.type,
    label: node.data.label,
    positionX: node.position.x,
    positionY: node.position.y,
    parameters: JSON.stringify(node.data.parameters ?? {}),
    credentialId: node.data.credentialId,
  } as WorkflowNode;
};
