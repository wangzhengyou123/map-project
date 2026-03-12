<template>
  <div class="count-card top-card-one-container">
    <div class="grid-item" v-for="(item, index) in topCardData.cardOne" :key="index">
      <div class="icon">
        <img class="icon-img" :src="item.iconClass" alt="图标">
      </div>
      <div class="title">{{ item.title }}</div>
      <div class="value">{{ item.value }}</div>
    </div>
  </div>
</template>

<script setup>
import { topCardData } from '@/consts/consts.js'
</script>

<style lang="scss" scoped>
  .top-card-one-container {
    // width: 100%;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5vw;
    .grid-item {
      display: flex;
      align-items: center;
      .icon {
        margin-right: 1.5vw;
        display: flex;
        justify-content: center;
        align-items: center;
        .icon-img {
          width: 2vw;
          height: 2vw;
          object-fit: cover;
        }
      }
      .title,
      .value {
        font-size: 1.6vw;
        font-weight: bold;
      }
      .title {
        margin-right: 2vw;
      }
    }
  }
</style>
