<template>
  <div>
    <admin-images v-model:images="myImages" />
  </div>
</template>

<script setup>

import AdminImages from '@/components/AdminImages.vue';
import { ref, watch } from 'vue';

const myImages = ref(['66db466d388ae0145b76abef', '66dd391b9a8e415a451256ad']);

// logger.log when myIngredients changes
watch(myImages.value, (newValue) => {
  logger.log(newValue);
});

</script>