export class WorkflowEdge {
  id!: string;
  workflowId!: string;
  sourceNodeId!: string;
  targetNodeId!: string;

  constructor(data: WorkflowEdge) {
    Object.assign(this, data);
  }
}
