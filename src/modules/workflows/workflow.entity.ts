import { WorkflowEdge } from '../workflow-edges/workflow-edge.entity';
import { WorkflowNode } from '../workflow-nodes/workflow-node.entity';

export class Workflow {
  id!: string;
  name!: string;
  userId!: string;
  createdAt!: string;
  updatedAt!: string;
  nodes!: WorkflowNode[];
  edges!: WorkflowEdge[];

  constructor(data: Omit<Workflow, 'formattedUpdatedAt'>) {
    Object.assign(this, data);
    this.nodes = data.nodes?.map((n) => new WorkflowNode(n)) ?? [];
    this.edges = data.edges?.map((e) => new WorkflowEdge(e)) ?? [];
  }

  get formattedUpdatedAt(): string {
    return new Date(this.updatedAt).toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }
}
