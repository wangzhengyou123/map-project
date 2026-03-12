<template>
  <div class="generalEchart-container">
    <v-chart ref="vChart" v-if="showPie" :option="option" :autoresize="true" />
  </div>
</template>

<script setup>
  /**
   * 通用图表，意思是不像饼图那样有单独的css和模板结构，而是通过props传入数据，然后根据数据生成图表
   * */

  import { defineProps } from "vue";
  import VChart from "vue-echarts";

  const props = defineProps({
    isBig: {
      type: Boolean,
      default: false,
    },
    option: {
      type: Object,
      required: true,
      default: () => {
        return {};
      },
    },
    showPie: {
      type: Boolean,
      required: true,
      default: false,
    },
    title: {
      type: String,
      default: "",
    },
  });
</script>

<style lang="scss" scoped>
  .generalEchart-container {
    width: 100%;
    height: 100%;
  }
</style>
