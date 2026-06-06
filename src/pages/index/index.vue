<template>
  <view class="content">
    <text class="title">{{ title }}</text>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

components: {
}


const title = ref('Hello3')
</script>

<style lang="scss">

.title {
  font-size: 36rpx;
  color: $uni-color-error;
}
</style>
