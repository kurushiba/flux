import { useEffect, useState } from 'react';
import './index.css';
import { workflowRepository } from '../../modules/workflows/workflow.repository';
import { toast } from 'sonner';
import type { Workflow } from '../../modules/workflows/workflow.entity';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchWorkflows();
  }, []);

  const fetchWorkflows = async () => {
    const data = await workflowRepository.getAll();
    setWorkflows(data);
  };

  const createWorkflow = async () => {
    const name = window.prompt('Workflow name:')?.trim();
    if (!name) return;

    setIsLoading(true);
    try {
      const workflow = await workflowRepository.create(name);
      navigate(`/workflows/${workflow.id}`);
      toast.success('ワークフローを作成しました');
    } catch (error) {
      console.error(error);
      toast.error('ワークフローの作成に失敗しました');
    } finally {
      setIsLoading(false);
    }
  };

  const deleteWorkflow = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();

    if (!window.confirm('このワークフローを削除しますか？')) return;

    try {
      await workflowRepository.delete(id);
      setWorkflows((prev) => prev.filter((w) => w.id !== id));
      toast.success('ワークフローを削除しました');
    } catch (error) {
      console.error(error);
      toast.error('ワークフローの削除に失敗しました');
    }
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">Workflows</h1>
        <button
          className="btn-primary"
          onClick={createWorkflow}
          disabled={isLoading}
        >
          + New Workflow
        </button>
      </div>

      {workflows.length === 0 ? (
        <div className="empty-state">
          <p>No workflows yet. Create one to get started.</p>
        </div>
      ) : (
        <div className="workflow-grid">
          {workflows.map((workflow) => (
            <div
              className="workflow-card"
              key={workflow.id}
              onClick={() => navigate(`/workflows/${workflow.id}`)}
            >
              <div className="workflow-card-header">
                <div className="workflow-card-icon">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <circle cx="4" cy="9" r="2.5" fill="currentColor" />
                    <circle cx="14" cy="4" r="2.5" fill="currentColor" />
                    <circle cx="14" cy="14" r="2.5" fill="currentColor" />
                    <line
                      x1="6.5"
                      y1="8"
                      x2="11.5"
                      y2="5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <line
                      x1="6.5"
                      y1="10"
                      x2="11.5"
                      y2="13"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="workflow-card-name">{workflow.name}</h3>
              <p className="workflow-card-date">
                Updated {workflow.formattedUpdatedAt}
              </p>
              <div className="workflow-card-actions">
                <button className="btn-ghost btn-sm">Edit</button>
                <button className="btn-ghost btn-sm">History</button>
                <button
                  className="btn-danger btn-sm"
                  onClick={(e) => deleteWorkflow(e, workflow.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
