export interface Message {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface CreateMessageRequest {
  author: string;
  text: string;
}

export interface HealthResponse {
  status: 'ok';
  uptimeSeconds: number;
}
