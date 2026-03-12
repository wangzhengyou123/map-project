<template>
  <div class="echarts-container" ref="cardRef" @click="handleShowDialog">
    <template v-if="showCard">
      <m-card :title="echartComponentConfig.title" :height="height">
        <component
          :is="echartComponentConfig.component"
          :title="echartComponentConfig.title"
          :showPie="showPie"
          :isBig="isBig"
          :option="option"
        ></component>
      </m-card>
    </template>
    <template v-else>
      <component
        :is="echartComponentConfig.component"
        :title="echartComponentConfig.title"
        :showPie="showPie"
        :isBig="isBig"
        :option="option"
      ></component>
    </template>
  </div>
</template>

<script setup>
  /**
   * 柱子顶部带方块的柱状图 示例
   * 1. 换组件图表类型修改 echartTypeKey  三种图表类型 PieEchart1(第一种饼图) PieEchart2(第二种饼图)  GeneralEchart(其他通用型图表)
   * 2. 修改option获取函数导入 在utils/echartsOptions.js 中查看
   * */
  import { ref, onBeforeUnmount, nextTick, defineProps, watch } from "vue";

  import { chart8Data } from "@/consts/consts";
  import mCard from "@/components/mCard/index.vue";
  import useThrottle from "@/hooks/useThrottle";
  import { getEchartComponentConfig } from "@/utils/echartTypesMap";
  import emitter from "@/utils/emitter";
  import { getBarChartOptionOfSeriesData } from "@/utils/echartsOptions";

  const echartTypeKey = "GeneralEchart";
  const componentName = "Echarts8";

  const echartComponentConfig = getEchartComponentConfig({
    key: echartTypeKey,
    title: "核心地域分布",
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
  const echartData = ref(chart8Data);

  const option = getBarChartOptionOfSeriesData(echartData.value, props.isBig, {
    title: "核心地域分布",
    /**一个x坐标对应的柱子数组*/
    seriesDataList: [
      {
        name: "用户数量",
        dataKey: "value1",
      },
      {
        name: "占比",
        dataKey: "value2",
      },
      // {
      //   name: "柱子示例3",
      //   dataKey: "value3",
      // },
    ],
    /**柱子label格式化函数*/
    seriesFormatter: (params)=>{
    console.log("柱子label格式化函数 ---- ", params);
    return `${params.value} ${params.seriesIndex === 0 ? "人" : "%"}`;},
    toolTipFormatter: (params)=>{
      console.log('toolTip格式化函数 ---- ', params)
      return `${params[0].name} <br /> ${params[0].seriesName}  ${params[0].marker}  ${params[0].value}人 <br />
        ${params[1].seriesName}  ${params[1].marker}  ${params[1].value}%
      `
    }
  });

  

  /**
   * 图表放大事件函数
   * */
  const handleShowDialog = () => {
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
