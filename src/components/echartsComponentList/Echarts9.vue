<template>
  <div
    class="echarts-container"
    ref="cardRef"
    @click="handleShowDialog('Echarts1')"
  >
    <template v-if="showCard">
      <m-card :title="echartComponentConfig.title" :height="height">
        <component
          :is="echartComponentConfig.component"
          :showPie="showPie"
          :isBig="isBig"
          :title="echartComponentConfig.title"
          :option="option"
        ></component>
      </m-card>
    </template>
    <template v-else>
      <component
        :is="echartComponentConfig.component"
        :showPie="showPie"
        :isBig="isBig"
        :title="echartComponentConfig.title"
        :option="option"
      ></component>
    </template>
  </div>
</template>

<script setup>
  import {
    ref,
    reactive,
    onBeforeUnmount,
    nextTick,
    defineProps,
    watch,
    computed,
  } from "vue";
  // 加载数据定义
  import { IncomeDistributionByAgeGroupData } from "@/consts/consts";
  import mCard from "@/components/mCard/index.vue";
  import useThrottle from "@/hooks/useThrottle";
  import { getEchartComponentConfig } from "@/utils/echartTypesMap";
  import emitter from "@/utils/emitter";
  import { getBarChartOption1 } from "@/utils/echartsOptions";

  const echartTypeKey = "GeneralEchart";
  const componentName = "Echarts3";

  const echartComponentConfig = getEchartComponentConfig({
    key: echartTypeKey,
    title: "图表三",
  });

  const props = defineProps({
    activeIndex: {
      type: [String, Number],
      default: 0,
    },
    showCard: {
      type: Boolean,
      default: true,
    },
    showEchartDom: {
      type: Boolean,
      default: false,
    },
    isBig: {
      type: Boolean,
      default: false,
    },
  });

  const cardRef = ref(null);
  const height = ref(200);
  const showPie = ref(false);

  const echartData = ref(IncomeDistributionByAgeGroupData);

  const option = getBarChartOption1(echartData.value, props.isBig);
  /**
   * 图表放大事件函数
   * */
  const handleShowDialog = (name) => {
    emitter.$emit("showEchartDialog", {
      title: echartComponentConfig.title,
      name: componentName,
    });
  };
  /**
   * 浏览器窗口大小发生变化的时候就执行一次
   * */
  const handleResize = () => {
    height.value = cardRef.value.offsetHeight - 2;
  };
  // 从工具函数 useThrottle 引入 销毁函数 destroy
  // 再组件或者页面关闭的时候执行销毁
  const { destroy } = useThrottle(handleResize);

  // 监听什么时候被销毁了,再销毁之前一小段时间执行
  onBeforeUnmount(() => {
    destroy();
  });

  watch(
    () => props.activeIndex,
    (value) => {
      if (Number(value) === 1) {
        nextTick(() => {
          handleResize();
          nextTick(() => {
            showPie.value = true;
          });
        });
      }
    },
    {
      immediate: true,
    }
  );
  watch(
    () => props.showEchartDom,
    (value) => {
      if (value) {
        nextTick(() => {
          handleResize();
          nextTick(() => {
            showPie.value = true;
          });
        });
      }
    },
    {
      immediate: true,
    }
  );
</script>

<style lang="scss" scoped>
  .echarts-container {
    width: 100%;
    height: 100%;
  }
</style>
