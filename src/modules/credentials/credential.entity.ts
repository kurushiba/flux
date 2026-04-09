export type CredentialType = 'OPENAI' | 'ANTHROPIC' | 'GEMINI';

export class Credential {
  id!: string;
  name!: string;
  type!: CredentialType;
  createdAt!: string;
  updatedAt!: string;

  constructor(data: Omit<Credential, 'formattedCreatedAt'>) {
    Object.assign(this, data);
  }

  get formattedCreatedAt(): string {
    return new Date(this.createdAt).toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }
}
