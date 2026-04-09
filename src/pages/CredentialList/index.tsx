import StatusBadge from '../../components/StatusBadge';
import './index.css';
import Modal from '../../components/Modal';
import { useEffect, useState } from 'react';
import type {
  Credential,
  CredentialType,
} from '../../modules/credentials/credential.entity';
import { credentialRepository } from '../../modules/credentials/credential.repository';
import { toast } from 'sonner';

export default function CredentialList() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [editingCredential, setEditingCredential] = useState<Credential | null>(
    null,
  );

  useEffect(() => {
    fetchCredntials();
  }, []);

  const fetchCredntials = async () => {
    const data = await credentialRepository.getAll();
    setCredentials(data);
  };

  const openCreateModal = () => {
    setEditingCredential(null);
    setIsModalOpen(true);
  };

  const openEditModal = (credential: Credential) => {
    setEditingCredential(credential);
    setIsModalOpen(true);
  };

  const createCredential = async (
    name: string,
    type: CredentialType,
    apiKey: string,
  ) => {
    try {
      const credential = await credentialRepository.create(name, type, apiKey);
      setCredentials((prev) => [credential, ...prev]);
      toast.success('クレデンシャルを作成しました');
    } catch (error) {
      console.error(error);
      toast.error('クレデンシャルの作成に失敗しました');
    }
  };

  const updateCredential = async (
    name: string,
    type: CredentialType,
    apiKey: string,
  ) => {
    if (!editingCredential) return;
    try {
      const credential = await credentialRepository.update(
        editingCredential.id,
        name,
        type,
        apiKey,
      );
      setCredentials((prev) =>
        prev.map((c) => (c.id === credential.id ? credential : c)),
      );
      toast.success('クレデンシャルを更新しました');
    } catch (error) {
      console.error(error);
      toast.error('クレデンシャルの更新に失敗しました');
    }
  };

  const deleteCredential = async (id: string) => {
    try {
      await credentialRepository.delete(id);
      setCredentials((prev) => prev.filter((c) => c.id !== id));
      toast.success('クレデンシャルを削除しました');
    } catch (error) {
      console.error(error);
      toast.error('クレデンシャルの削除に失敗しました');
    }
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">Credentials</h1>
        <button className="btn-primary" onClick={openCreateModal}>
          + Add Credential
        </button>
      </div>

      {credentials.length === 0 ? (
        <div className="empty-state">
          <p>No credentials yet. Add one to get started.</p>
        </div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {credentials.map((credential) => (
              <tr key={credential.id}>
                <td>{credential.name}</td>
                <td>
                  <StatusBadge type={credential.type} />
                </td>
                <td>{credential.formattedCreatedAt}</td>
                <td className="actions-cell">
                  <button
                    className="btn-ghost btn-sm"
                    onClick={() => openEditModal(credential)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn-danger btn-sm"
                    onClick={() => deleteCredential(credential.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {isModalOpen && (
        <Modal
          title={editingCredential ? 'Edit Credential' : 'Add Credential'}
          editingCredential={editingCredential}
          onClose={() => setIsModalOpen(false)}
          onSubmit={editingCredential ? updateCredential : createCredential}
        />
      )}
    </div>
  );
}
