<template>
  <div
    class="echarts-container"
    ref="cardRef"
    @click="handleShowDialog"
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
/**
   * 折线图 示例
   * 1. 换组件图表类型修改 echartTypeKey  三种图表类型 PieEchart1(第一种饼图) PieEchart2(第二种饼图)  GeneralEchart(其他通用型图表)
   * 2. 修改option获取函数导入 在utils/echartsOptions.js 中查看
   * */
  import {
    ref,
    onBeforeUnmount,
    nextTick,
    defineProps,
    watch,
  } from "vue";
  // 加载数据定义
  import { chart6Data } from "@/consts/consts";
  import mCard from "@/components/mCard/index.vue";
  import useThrottle from "@/hooks/useThrottle";
  import { getEchartComponentConfig } from "@/utils/echartTypesMap";
  import emitter from "@/utils/emitter";
  import { getLineChartOption } from "@/utils/echartsOptions";

  const echartTypeKey = "GeneralEchart";
  const componentName = "Echarts6";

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

  const option = getLineChartOption(chart6Data, props.isBig, {
    /**纵坐标显示标题*/
    title: "人数",
    /** toolTip格式化函数 */
    toolTipFormatter: (params) => {
      console.log("格式化函数 ---- ", params);
      return `${params[0].seriesName}  ${params[0].marker}  ${params[0].value}`
    },
    /**seriesDataList 用于判断有多少条线*/
    seriesDataList: [
      {
        name: "用户数量", // 线条名称
        dataKey: "value1", // 对应数据对象的哪一个字段
      },
      {
        name: "占比", // 线条名称
        dataKey: "value2", // 对应数据对象的哪一个字段
      },
      // {
      //   name: "测试线条3", // 线条名称
      //   dataKey: "value3", // 对应数据对象的哪一个字段
      // },
    ],
  });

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
