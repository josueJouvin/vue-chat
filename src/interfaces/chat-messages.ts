export interface ChatMessage {
  id: string;
  message: string;
  itsMine: boolean;
  imageUrl?: string;
}
