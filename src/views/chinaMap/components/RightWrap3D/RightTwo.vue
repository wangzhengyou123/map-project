<template>
  <div class="page-echarts-region-container">
    <div class="echarts-card-container">13131313131313</div>
    <div class="echarts-card-container">14141414141414</div>
    <div class="echarts-card-container">15151515151515</div>
    <div class="echarts-card-container">16161616161616</div>
  </div>
</template>

<script setup>
import emitter from "@/utils/emitter";

const props = defineProps({
  activeIndex: {
    type:[String, Number],
    default: 0
  }
})
const nameTitleMap = {
  PercentageOfActiveUsersInTheRegion: "项目关联消费潜力",
  UserBehaviorDataAnalysis: "套餐成本结构分析",
  TrafficDetailsFromDifferentChannels: "用户支付意愿调研",
  };

  const handleShowDialog = (name) => {
    emitter.$emit("showEchartDialog", {
      name: name,
      title: nameTitleMap[name],
    });
  };
</script>

<style lang="scss" scoped>

</style>