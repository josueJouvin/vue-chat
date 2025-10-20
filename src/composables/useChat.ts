import { sleep } from '@/helpers/sleep';
import type { ChatMessage } from '@/interfaces/chat-messages';
import type { YesNoResponse } from '@/interfaces/yes-no.response';
import { ref } from 'vue';

export const useChat = () => {
  const messages = ref<ChatMessage[]>([]);

  const getResponse = async () => {
    const res = await fetch('https://yesno.wtf/api');
    const data = (await res.json()) as YesNoResponse;

    return data;
  };

  const onMessage = async (text: string) => {
    if (!text.trim().length) return;

    messages.value.push({
      id: `${Math.random()}`,
      message: text,
      itsMine: true,
    });

    if (!text.endsWith('?')) return;

    await sleep();
    const { answer, image } = await getResponse();
    messages.value.push({
      id: `${Math.random()}`,
      message: answer,
      itsMine: false,
      imageUrl: image,
    });
  };

  return {
    messages,
    onMessage,
  };
};
