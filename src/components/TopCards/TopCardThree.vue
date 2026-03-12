<template>
  <div class="count-card top-card-three-container">
    <div class="left-container">
      <span class="title" style="margin-right: 0.5vw">{{
        topCardData.cardThree.totalData.title
      }}</span>
      <span class="title" style="margin-right: 0.2vw">{{
        topCardData.cardThree.totalData.value
      }}</span>
      <span class="unity">{{ topCardData.cardThree.totalData.unity }}</span>
    </div>
    <div class="right-container">
      <div
        class="right-item"
        v-for="(item, index) in topCardData.cardThree.list"
        :key="index"
      >
        <span class="item-name">{{ item.name }}</span>
        <div>
          <span style="margin-right: 0.2vw">{{ item.value }}</span>
          <span class="item-unity">{{ item.unity }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { topCardData } from "@/consts/consts";
</script>

<style lang="scss" scoped>
  .top-card-three-container {
    width: 100%;
    background: linear-gradient(to right, #002f70, #89a5c9);
    padding: 0.6vw 1vw;
    color: #fff;
    font-weight: bold;
    opacity: 0.85;
    display: flex;
    align-items: center;
    border-radius: 2px;
    font-family: "Alibaba PuHuiTi";
    font-weight: bold;
    background: -webkit-linear-gradient(rgb(234 247 255), rgb(121 191 249));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    .left-container {
      flex: 1 1auto;
      margin-right: 2vw;
      .title {
        font-size: 1.6vw;
      }
    }
    .unity {
      font-size: 0.9vw;
    }
    .right-container {
      flex: 1 1 auto;
      display: flex;
      justify-content: space-around;
      .right-item {
        padding-left: 2vw;
        display: flex;
        flex-direction: column;
        align-items: center;
        font-size: 1vw;
        font-weight: bold;
        border-left: 0.2vw dashed #fff;
        margin-right: 1vw;
        .item-name {
          margin-bottom: 0.5vw;
        }
        &:last-child {
          margin-right: none;
        }
      }
    }
  }
</style>
