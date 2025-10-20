<script setup lang="ts">
import type { ChatMessage } from '@/interfaces/chat-messages';
import ChatBubble from './ChatBubble.vue';
import { nextTick, ref, watch } from 'vue';

interface Props {
  messages: ChatMessage[];
}

const { messages } = defineProps<Props>();

const chatRef = ref<HTMLDivElement | null>(null);

watch(
  () => messages,
  async (newMessages) => {
    if (newMessages.length > 0) {
      await nextTick();
      if (chatRef.value) {
        const container = chatRef.value;
        container.scrollTop = container.scrollHeight;
      }
    }
  },
  { deep: true },
);
</script>

<template>
  <div ref="chatRef" class="flex-1 overflow-y-auto p-4">
    <div class="flex flex-col space-y-2">
      <ChatBubble v-for="data in messages" :key="data.id" v-bind="data" />
    </div>
  </div>
</template>
