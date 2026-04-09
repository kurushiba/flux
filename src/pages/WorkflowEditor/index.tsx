import './index.css';
import '@xyflow/react/dist/style.css';
import EditorHeader from './EditorHeader';
import NodePalette from './NodePalette';
import NodeConfigPanel from './NodeConfigPanel';
import {
  addEdge,
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  useEdgesState,
  useNodesState,
  useReactFlow,
  type Edge,
  type Node,
} from '@xyflow/react';
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import type { Workflow } from '../../modules/workflows/workflow.entity';
import { workflowRepository } from '../../modules/workflows/workflow.repository';
import {
  NODE_MAP,
  type NodeData,
  type NodeType,
} from '../../modules/workflow-nodes/workflow-node.entity';
import InitialNode from '../../components/nodes/InitialNode';
import OpenAINode from '../../components/nodes/OpenAINode';
import HttpRequestNode from '../../components/nodes/HttpRequestNode';
import AnthropicNode from '../../components/nodes/AnthropicNode';
import GeminiNode from '../../components/nodes/GeminiNode';
import DiscordNode from '../../components/nodes/DiscordNode';
import SlackNode from '../../components/nodes/SlackNode';
import {
  fromRFNode,
  toRFNode,
} from '../../modules/workflow-nodes/workflow-node.factory';
import { toast } from 'sonner';
import type { Credential } from '../../modules/credentials/credential.entity';
import { credentialRepository } from '../../modules/credentials/credential.repository';
import {
  fromRFEdge,
  toRFEdge,
} from '../../modules/workflow-edges/workflow-edge.factory';
import type {
  ExecutionUpdate,
  WorkflowToken,
} from '../../modules/workflow-executions/workflow-execution.entity';
import { WorkflowExecutionRepository } from '../../modules/workflow-executions/workflow-execution.repository';
import { useInngestSubscription } from '@inngest/realtime/hooks';

const nodeTypes = {
  INITIAL: InitialNode,
  OPENAI: OpenAINode,
  HTTP_REQUEST: HttpRequestNode,
  ANTHROPIC: AnthropicNode,
  GEMINI: GeminiNode,
  DISCORD: DiscordNode,
  SLACK: SlackNode,
};

export type AppNode = Node<NodeData>;

function WorkflowEditorContent() {
  const { id } = useParams<{ id: string }>();
  const [workflow, setWorkflow] = useState<Workflow | null>(null);
  const [nodes, setNodes, onNodesChange] = useNodesState<AppNode>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const { screenToFlowPosition } = useReactFlow();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedNode, setSelectedNode] = useState<AppNode | null>(null);
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [workflowToken, setWorkflowToken] = useState<WorkflowToken | null>(
    null,
  );
  const { freshData } = useInngestSubscription({
    token: workflowToken as any,
    bufferInterval: 0,
  });

  useEffect(() => {
    if (!freshData?.length) return;

    for (const msg of freshData) {
      const update = msg.data as ExecutionUpdate | undefined;
      if (!update) continue;

      if (update.type === 'node') {
        updateNodeData(update.nodeId, { status: update.status });
      } else if (update.type === 'execution') {
        setWorkflowToken(null);
        if (update.status === 'SUCCESS') {
          toast.success('ワークフローの実行に成功しました');
        } else {
          toast.error('ワークフローの実行に失敗しました');
        }
      }
    }
  }, [freshData]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const fetchWorkflow = async () => {
      const workflow = await workflowRepository.getById(id!);
      setWorkflow(workflow);
      setNodes(workflow.nodes.map(toRFNode));
      setEdges(workflow.edges.map(toRFEdge));
    };
    const fetchCredentials = async () => {
      const credentials = await credentialRepository.getAll();
      setCredentials(credentials);
    };
    fetchWorkflow();
    fetchCredentials();
  };

  const onDrop = (event: React.DragEvent) => {
    event.preventDefault();
    const nodeType = event.dataTransfer.getData('nodeType') as NodeType;
    if (!nodeType) return;

    const position = screenToFlowPosition({
      x: event.clientX,
      y: event.clientY,
    });

    const info = NODE_MAP[nodeType];

    const newNode: AppNode = {
      id: crypto.randomUUID(),
      type: nodeType,
      position,
      data: {
        label: info.label,
        type: nodeType,
        credentialId: null,
      },
    };
    setNodes((prev) => [...prev, newNode]);
  };

  const onDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  };

  const saveWorkflow = async (name: string) => {
    setIsLoading(true);

    try {
      await workflowRepository.update(id!, {
        name,
        nodes: nodes.map(fromRFNode),
        edges: edges.map(fromRFEdge),
      });
      toast.success('ワークフローを更新しました');
    } catch (error) {
      console.error(error);
      toast.error('ワークフローの更新に失敗しました');
    } finally {
      setIsLoading(false);
    }
  };

  const updateNodeData = (nodeId: string, data: Partial<NodeData>) => {
    setNodes((prev) =>
      prev.map((n) =>
        n.id === nodeId ? { ...n, data: { ...n.data, ...data } } : n,
      ),
    );
    setSelectedNode((prev) =>
      prev?.id === nodeId ? { ...prev, data: { ...prev.data, ...data } } : prev,
    );
  };

  const deleteNode = (nodeId: string) => {
    if (!window.confirm('このノードを削除しますか？')) return;

    setNodes((prev) => prev.filter((node) => node.id !== nodeId));
  };

  const deleteEdge = (edgeId: string) => {
    if (!window.confirm('この接続を削除しますか？')) return;

    setEdges((prev) => prev.filter((edge) => edge.id !== edgeId));
  };

  const executeWorkflow = async () => {
    try {
      setNodes((prev) =>
        prev.map((node) => ({
          ...node,
          data: { ...node.data, status: undefined },
        })),
      );

      const { executionId } = await workflowRepository.execute(id!);
      const token =
        await WorkflowExecutionRepository.getRealtimeToken(executionId);
      setWorkflowToken(token);
    } catch (error) {
      console.error(error);
      toast.error('ワークフローの実行に失敗しました');
    }
  };

  if (!workflow) return null;

  return (
    <div className="editor-layout">
      <EditorHeader
        workflow={workflow}
        isLoading={isLoading}
        onSave={saveWorkflow}
        onExecute={executeWorkflow}
      />

      <div className="editor-body">
        <NodePalette />

        <div
          className="react-flow-wrapper"
          onDrop={onDrop}
          onDragOver={onDragOver}
        >
          <ReactFlow
            nodeTypes={nodeTypes}
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={(params) => setEdges((prev) => addEdge(params, prev))}
            onNodeClick={(_, node) => setSelectedNode(node)}
            onEdgeClick={(_, edge) => deleteEdge(edge.id)}
          >
            <Background color="#1e1e2e" />
            <Controls showFitView={false} showInteractive={false} />
            <MiniMap
              maskColor="rgba(13,13,20,0.7)"
              nodeColor={(node: AppNode) => NODE_MAP[node.data.type].color}
            />
          </ReactFlow>
        </div>

        <NodeConfigPanel
          node={selectedNode}
          credentials={credentials}
          onUpdate={updateNodeData}
          onClose={() => setSelectedNode(null)}
          onDelete={deleteNode}
        />
      </div>
    </div>
  );
}

export default function WorkflowEditor() {
  return (
    <ReactFlowProvider>
      <WorkflowEditorContent />
    </ReactFlowProvider>
  );
}
