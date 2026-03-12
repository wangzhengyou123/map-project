import * as echarts from "echarts";

/**
 * 自定义echarts颜色数组,用于针对于图表自定义颜色
 * */
export const itemStyleList = [
  {
    color: new echarts.graphic.LinearGradient(0, 0, 1, 1, [
      { offset: 0, color: "rgba(3,65,128,1)" },
      { offset: 1, color: "rgba(115,208,255,1)" },
    ]),
  },
  {
    color: new echarts.graphic.LinearGradient(0, 0, 1, 1, [
      { offset: 0, color: "rgba(11, 77, 44, 1)" },
      { offset: 1, color: "rgba(77, 255, 181, 1)" },
    ]),
  },
  {
    color: new echarts.graphic.LinearGradient(0, 0, 1, 1, [
      { offset: 0, color: "rgba(117, 117, 117, 1)" },
      { offset: 1, color: "rgba(230, 230, 230, 1)" },
    ]),
  },
  {
    color: new echarts.graphic.LinearGradient(0, 0, 1, 1, [
      { offset: 0, color: "rgba(153, 105, 38, 1)" },
      { offset: 1, color: "rgba(255, 200, 89, 1)" },
    ]),
  },
];

/**
 * 自定义echarts折现图表颜色
 * */
export const LineItemColorList = [
  {
    mainLineStyle: {
      shadowColor: "rgba(115, 208, 255, 1)",
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        {
          offset: 0,
          color: "rgba(115, 208, 255, 1)",
        },
        {
          offset: 1,
          color: "rgba(18,60,98,1)",
        },
      ]),
    },
    assistantLineStyle: {
      shadowColor: "rgba(0, 0, 0, 0.4)",
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        {
          offset: 0,
          color: "rgba(115, 208, 255, 1)",
        },
        {
          offset: 1,
          color: "rgba(18,60,98,1)",
        },
      ]),
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: "rgba(25, 255, 236, 0.4)",
          },
          {
            color: "rgba(51, 153, 255, 0)",
            offset: 1,
          },
        ]),
      },
    },
  },
  {
    mainLineStyle: {
      shadowColor: "rgba(69, 233, 164, 1)",
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        {
          offset: 0,
          color: "#45E9A4",
        },
        {
          offset: 1,
          color: "rgba(19,99,61,1)",
        },
      ]),
    },
    assistantLineStyle: {
      shadowColor: "rgba(0, 0, 0, 0.4)",
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        {
          offset: 0,
          color: "#44E6A2",
        },
        {
          offset: 1,
          color: "rgba(19,99,61,1)",
        },
      ]),
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: "rgba(25, 255, 236, 0.4)",
          },
          {
            color: "rgba(51, 153, 255, 0)",
            offset: 1,
          },
        ]),
      },
    },
  },
  {
    mainLineStyle: {
      shadowColor: "rgb(156, 15, 149)",
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        {
          offset: 0,
          color: "rgb(156, 15, 149)",
        },
        {
          offset: 1,
          color: "rgba(19,99,61,1)",
        },
      ]),
    },
    assistantLineStyle: {
      shadowColor: "rgba(0, 0, 0, 0.4)",
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        {
          offset: 0,
          color: "rgb(156, 15, 149)",
        },
        {
          offset: 1,
          color: "rgba(19,99,61,1)",
        },
      ]),
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: "rgba(255, 25, 236, 0.4)",
          },
          {
            color: "rgba(51, 153, 255, 0)",
            offset: 1,
          },
        ]),
      },
    },
  },
];

/**
 * 图表通用颜色数组
 * */
export const color = [
  "#c487ee",
  "#deb140",
  "#49dff0",
  "#034079",
  "#6f81da",
  "#00ffb4",
];

/**
 * 放大版 echart文字大小
 * */
export const bigFontSize = 20;

/**
 * 普通版 echart文字大小
 * */
export const defaultFontSize = 12;

/**
 * tooltip配置
 * */
export const tooltip = {
  trigger: "axis",
  axisPointer: {
    type: "shadow",
    shadowStyle: { opacity: 0 },
  },
  backgroundColor: "rgba(0,0,0,1)",
  borderWidth: 1,
  borderColor: "#ffffff",
  textStyle: {
    color: "#ffffff",
    fontSize: defaultFontSize,
  },
};

/**
 * title配置
 * */
export const title = {
  left: "5%",
  top: "8%",
  textStyle: {
    color: "#ffffff",
    fontSize: defaultFontSize,
  },
};

/**
 * grid配置
 * width: "90%",
  height: "86%",
 * */
export const grid = { left: "3%", top: "8%", right: "3%", bottom: "3%" };
