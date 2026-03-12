<template>
  <div class="count-card top-card-two-container">
    <div
      class="grid-item"
      :style="{
        color: item.color,
      }"
      v-for="(item, index) in topCardData.cardTwo"
      :key="index"
    >
      <div class="name">{{ item.name }}</div>
      <div class="value">{{ item.value }}</div>
    </div>
  </div>
</template>

<script setup>
  import { topCardData } from "@/consts/consts";
</script>

<style lang="scss" scoped>
  .top-card-two-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-gap: 1.5vw;
    .grid-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding-left: 1.5vw;
      font-family: "Alibaba PuHuiTi";
      font-weight: bold;
      background: -webkit-linear-gradient(rgb(234 247 255), rgb(121 191 249));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      // border-left: 0.5vw solid #0099B5;
      .name {
        margin-bottom: 1vw;
        font-size: 1.3vw;
      }
      .value {
        font-size: 2vw;
        font-weight: bold;
      }
    }
  }
</style>
