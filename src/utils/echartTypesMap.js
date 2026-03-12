/**
 * 这里处理echarts图表类型映射
 * */
import { markRaw } from "vue";
/**第一种饼图类型*/
import PieEchart1 from "@/components/echartsTypes/PieEchart1.vue";
/**第二种饼图类型*/
import PieEchart2 from "@/components/echartsTypes/PieEchart2.vue";
/**通用性图表*/
import GeneralEchart from '@/components/echartsTypes/GeneralEchart.vue';

export const componentsTypeMap = {
  PieEchart1: markRaw(PieEchart1),
  PieEchart2: markRaw(PieEchart2),
  GeneralEchart: markRaw(GeneralEchart),
};

/**
 * 通过函数处理组件和标题之间的映射
 * */ 
export const getEchartComponentConfig = (
  option = {
    key: "",
    title: "",
  }
) => {
  return {
    component: componentsTypeMap[option.key],
    title: option.title,
  };
};
