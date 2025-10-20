<script setup lang="ts">
interface Props {
  message: string;
  itsMine: boolean;
  imageUrl?: string;
}

defineProps<Props>();
</script>

<template>
  <div v-if="itsMine" class="flex justify-end">
    <div class="bg-blue-200 text-black p-2 rounded-lg max-w-xs">{{ message }}</div>
  </div>

  <!-- Example Received Message -->
  <div v-else class="flex">
    <div class="bg-gray-300 text-black p-2 rounded-lg max-w-xs">
      <span class="capitalize">{{ message }}</span>
      <img
        v-if="imageUrl"
        :src="imageUrl"
        alt="YesNoImage"
        class="size-52 object-cover rounded-md"
      />
    </div>
  </div>
</template>
