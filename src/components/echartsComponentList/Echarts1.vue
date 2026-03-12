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
          :title="echartComponentConfig.title"
          :option="option"
          :showPie="showPie"
          :isBig="isBig"
          :unit="'%'"
        ></component>
      </m-card>
    </template>
    <template v-else>
      <component
        :is="echartComponentConfig.component"
        :title="echartComponentConfig.title"
        :option="option"
        :showPie="showPie"
        :isBig="isBig"
        :unit="'%'"
      ></component>
    </template>
  </div>
</template>

<script setup>
  /**
   * 第一种饼图组件
   * 1. 换组件图表类型修改 echartTypeKey  三种图表类型 PieEchart1(第一种饼图) PieEchart2(第二种饼图)  GeneralEchart(其他通用型图表)
   * 2. 修改option获取函数导入 在utils/echartsOptions.js 中查看
   * 饼图图表  尽量不要跟换类型
   * */
  import {
    ref,
    reactive,
    onBeforeUnmount,
    nextTick,
    defineProps,
    watch,
  } from "vue";
  // 加载数据定义
  import { chart1Data } from "@/consts/consts";
  import mCard from "@/components/mCard/index.vue";
  import useThrottle from "@/hooks/useThrottle";
  import { getEchartComponentConfig } from "@/utils/echartTypesMap";
  import emitter from "@/utils/emitter";

  const echartTypeKey = "PieEchart1";
  const componentName = "Echarts1";

  const echartComponentConfig = getEchartComponentConfig({
    key: echartTypeKey,
    title: "年龄分布",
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
  const option = reactive({
    color: ["#17E6C3", "#40CFFF", "#1979FF", "#FFC472"],
    data: chart1Data.data,
  });

  const setDataStyle = () => {
    option.data.forEach((item, index) => {
      item.itemStyle = {
        borderColor: option.color[index % option.color.length],
      };
    });
  };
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

  setDataStyle();
</script>

<style lang="scss" scoped>
  .echarts-container {
    width: 100%;
    height: 100%;
  }
</style>
