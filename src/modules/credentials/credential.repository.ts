import api from '../../lib/api';
import { Credential, type CredentialType } from './credential.entity';

export const credentialRepository = {
  async getAll(): Promise<Credential[]> {
    const result = await api.get('/credentials');
    return result.data.map((c: Credential) => new Credential(c));
  },
  async create(
    name: string,
    type: CredentialType,
    apiKey: string,
  ): Promise<Credential> {
    const result = await api.post('/credentials', {
      name,
      type,
      data: { apiKey },
    });
    return new Credential(result.data);
  },
  async update(
    id: string,
    name: string,
    type: CredentialType,
    apiKey: string,
  ): Promise<Credential> {
    const result = await api.patch(`/credentials/${id}`, {
      name,
      type,
      data: { apiKey },
    });
    return new Credential(result.data);
  },
  async delete(id: string): Promise<void> {
    await api.delete(`/credentials/${id}`);
  },
};
