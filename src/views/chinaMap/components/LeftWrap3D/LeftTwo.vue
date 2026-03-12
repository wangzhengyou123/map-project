<template>
  <div class="page-echarts-region-container">
    <div class="echarts-card-container">999999999</div>
    <div class="echarts-card-container">10101010101010</div>
    <div class="echarts-card-container">11 11 11 11 11 11</div>
    <div class="echarts-card-container">121212121212</div>
  </div>
</template>

<script setup>
  import emitter from "@/utils/emitter";

  const props = defineProps({
    activeIndex: {
      type: [String, Number],
      default: 0,
    },
  });

  const nameTitleMap = {
    SalesDataOfDifferentCategories: "目标客群兴趣分布",
    ChannelSalesAnalysis: "内容互动率对比",
    UVValueFromDifferentChannels: "项目需求强度与溢价能力",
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
