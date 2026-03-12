<template>
  <div class="page-echarts-region-container">
    <div class="left-card echarts-card-container">
      <Echarts1 :activeIndex="activeIndex" />
    </div>
    <div class="left-card echarts-card-container">
      <Echarts2 :activeIndex="activeIndex" />
    </div>
    <div class="left-card echarts-card-container">
      <Echarts3 :activeIndex="activeIndex" />
    </div>
    <!-- <div class="left-card echarts-card-container">
      <Echarts4 :activeIndex="activeIndex" />
    </div> -->
  </div>
</template>

<script setup>
  import Echarts1 from "@/components/echartsComponentList/Echarts1.vue";
  import Echarts2 from "@/components/echartsComponentList/Echarts2.vue";
  import Echarts3 from "@/components/echartsComponentList/Echarts3.vue";
  import Echarts4 from "@/components/echartsComponentList/Echarts4.vue";

  import { defineProps } from "vue";

  const props = defineProps({
    activeIndex: {
      type: [String, Number],
      default: 0,
    },
  });
</script>

<style lang="scss" scoped></style>
