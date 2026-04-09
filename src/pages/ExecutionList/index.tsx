import { useEffect, useState } from 'react';
import StatusBadge from '../../components/StatusBadge';
import './index.css';
import type { WorkflowExecution } from '../../modules/workflow-executions/workflow-execution.entity';
import { useNavigate, useParams } from 'react-router-dom';
import { WorkflowExecutionRepository } from '../../modules/workflow-executions/workflow-execution.repository';

export default function ExecutionList() {
  const [executions, setExecutions] = useState<WorkflowExecution[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { workflowId } = useParams<{ workflowId: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    fetchExecutions();
  }, [workflowId]);

  const fetchExecutions = async () => {
    setIsLoading(true);

    try {
      const executions = await WorkflowExecutionRepository.getAll(workflowId!);
      setExecutions(executions);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            className="btn btn-ghost"
            onClick={() => navigate(`/workflows/${workflowId}`)}
          >
            ← Back to Editor
          </button>
          <h1 className="page-title">Execution History</h1>
        </div>
      </div>

      {isLoading ? (
        <div className="execution-list-empty">Loading...</div>
      ) : executions.length === 0 ? (
        <div className="execution-list-empty">
          No executions yet. Run your workflow to get started.
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Status</th>
                <th>Started</th>
                <th>Finished</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              {executions.map((execution) => (
                <tr key={execution.id}>
                  <td>
                    <StatusBadge type={execution.status} />
                  </td>
                  <td className="execution-date">
                    {execution.formattedStartedAt}
                  </td>
                  <td className="execution-date">
                    {execution.formattedFinishedAt}
                  </td>
                  <td className="execution-duration">{execution.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
