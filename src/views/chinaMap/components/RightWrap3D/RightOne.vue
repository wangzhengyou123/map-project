<template>
  <div class="page-echarts-region-container">
    <div class="right-card echarts-card-container">
      <Echarts5 :activeIndex="activeIndex" />
    </div>
     <div class="right-card echarts-card-container">
      <Echarts4 :activeIndex="activeIndex" />
    </div>
    <!--<div class="right-card echarts-card-container">
      <Echarts7 :activeIndex="activeIndex" />
    </div> -->
    <div class="right-card echarts-card-container">
      <Echarts8 :activeIndex="activeIndex" />
    </div>
  </div>
</template>

<script setup>
 import Echarts4 from "@/components/echartsComponentList/Echarts4.vue";
import Echarts5 from "@/components/echartsComponentList/Echarts5.vue";
import Echarts6 from "@/components/echartsComponentList/Echarts6.vue";
import Echarts7 from "@/components/echartsComponentList/Echarts7.vue";
import Echarts8 from "@/components/echartsComponentList/Echarts8.vue";

  const props = defineProps({
    activeIndex: {
      type: [String, Number],
      default: 0,
    },
  });

</script>

<style lang="scss" scoped>

</style>
