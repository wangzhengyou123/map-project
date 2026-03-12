/**
 * 这个文件专门定义所有图表获取option配置，
 * 每一种图表对应一个option配置，同时对应一个函数
 * 函数返回option配置
 * 根据传入的数据来生成option配置
 * */
import * as echarts from "echarts";
import {
  itemStyleList,
  color,
  bigFontSize,
  defaultFontSize,
  tooltip,
  title,
  grid,
  LineItemColorList,
} from "@/consts/echartsConfig";

/**
 * 获取饼图的option配置 对应 PieEchart2公共自定义图表组件
 * @param data 数据
 * @param isBig 是否是 BIG(放大) 尺寸
 * @param config 配置项(可以自己传入配置，修改函数)
 * */
export function getPieOption(data = {}, isBig = false, config = {}) {
  return {
    tooltip: {
      ...tooltip,
      textStyle: {
        color: "#ffffff",
        fontSize: isBig ? bigFontSize : defaultFontSize,
      },
    },
    series: [
      {
        name: config.seriesName || "",
        type: "pie",
        itemStyle: {
          borderWidth: 5,
          borderColor: "rgba(26, 57, 77,1)",
        },
        label: { show: false },
        radius: ["55%", "80%"],
        color: color,
        data: data.data?.map((item, index) => {
          return {
            name: item.name,
            value: item.value,
            itemStyle: itemStyleList[index % itemStyleList.length],
          };
        }),
      },
    ],
  };
}

/**
 * 获取柱状图配置  上方是尖尖的
 * @param data 数据
 * @param isBig 是否是 BIG(放大) 尺寸
 * @param option 配置项(可以自己传入配置，修改函数)
 * */
export const getBarChartOption1 = (data = {}, isBig = false, option = {}) => {
  return {
    color,
    tooltip: {
      ...tooltip,
      textStyle: {
        color: "#ffffff",
        fontSize: isBig ? bigFontSize : defaultFontSize,
      },
      formatter: `{b}{c}`, //`{b}{c}%`,
    },
    grid: {
      ...grid,
      top: "18%",
      bottom: "10%",
      containLabel: true,
    },
    xAxis: {
      data: data.data.map((item) => item.name),
      axisLabel: {
        inside: true,
        color: "#fff",
        rotate: isBig ? 0 : 45,
        interval: 0,
        fontSize: isBig ? bigFontSize : defaultFontSize,
      },
      axisTick: {
        show: false,
      },
      axisLine: {
        show: false,
      },
      z: 10,
    },
    yAxis: [
      {
        show: false,
        name: "",
        type: "value",
        interval: 20,
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        splitLine: {
          show: false,
        },
        axisLabel: {
          // color: "#fff",
          fontSize: isBig ? bigFontSize : defaultFontSize,
          // formatter: function (value) {
          //   return value; //+ "%";
          // },
        },
      },
    ],
    series: [
      {
        name: "占比",
        type: "pictorialBar",
        symbol: "path://M0,10 L10,10 C5.5,10 5.5,5 5,0 C4.5,5 4.5,10 0,10 z",
        label: {
          show: true,
          position: "top",
          distance: 10,
          color: "#ffffff",
          fontSize: isBig ? bigFontSize : defaultFontSize,
          formatter: function (params) {
            return params.value; // + "%";
          },
        },
        data: data.data.map((item, index) => {
          return {
            value: item.value,
            itemStyle: itemStyleList[index % itemStyleList.length],
          };
        }),
      },
    ],
  };
};

/**
 * 获取横向的柱状图统计配置
 * @param data 数据
 * @param isBig 是否是 BIG(放大) 尺寸
 * @param option 配置项(可以自己传入配置，修改函数)
 * */
export const getHorizontalBarChartOption = (
  data,
  isBig = false,
  option = {}
) => {
  console.log("option   ", option, option.unit);
  return {
    tooltip: {
      ...tooltip,
      textStyle: {
        color: "#ffffff",
        fontSize: isBig ? bigFontSize : defaultFontSize,
      },
    },
    legend: {
      top: "8%",
      icon: "circle",
      itemWidth: 8,
      itemHeight: 8,
      textStyle: {
        color: "#90979c",
        fontSize: 12,
        lineHeight: 20,
      },
    },
    grid: {
      ...grid,
      left: "5%",
      top: "10%",
      width: "90%",
      height: "86%",
    },
    color,
    xAxis: [
      {
        type: "value",
        interval: 0,

        axisLine: {
          show: false,
          lineStyle: {
            color: "#407A80",
          },
        },
        axisTick: {
          show: false,
        },
        splitLine: {
          show: false,
        },
        axisLabel: {
          color: "#CFDAE6",
          fontSize: isBig ? bigFontSize : defaultFontSize,
          interval: 0,
        },
      },
    ],

    yAxis: [
      {
        type: "category",
        inverse: true,
        axisLabel: {
          color: "#CFDAE6",
          fontSize: isBig ? bigFontSize : defaultFontSize,
          interval: 0,
          show: false,
          verticalAlign: "top",
        },
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        splitLine: {
          show: false,
        },
        data: data.data.map((elm) => elm.name), //["扶贫资金", "医疗卫生", "渔业资金", "社区改造"],
      },
      {
        inverse: true,
        axisLine: {
          show: false,
          lineStyle: {
            color: "rgba(0,0,0,0)",
          },
        },
        data: [],
      },
    ],
    series: [
      {
        data: data.data.map((elm, index) => {
          return {
            value: elm.value,
            itemStyle: itemStyleList[index % itemStyleList.length],
          };
        }),
        barGap: "18",
        type: "bar",
        barWidth: isBig ? 37 : 7,
        yAxisIndex: 0,
        showBackground: false,
        z: 2,
        label: {
          show: true,
          position: "middle",
          padding: isBig ? [-28, 0, 0, 0] : [-15, 0, 0, 0],
          color: "#FFFFFF",
          fontSize: isBig ? bigFontSize : defaultFontSize,
          formatter: function (params) {
            return `${params.name}   ${params.value}   ${
              option.unit || "单位"
            }`;
            return "";
          },
          rich: {
            title: {
              color: "#FFFFFF",
              fontSize: isBig ? bigFontSize : defaultFontSize,
            },
            value: {
              fontSize: isBig ? bigFontSize : defaultFontSize,
            },
            unit: {
              color: "#717477",
              fontSize: isBig ? bigFontSize : defaultFontSize,
            },
          },
        },
        itemStyle: {
          borderRadius: 20,
          borderWidth: 2,
          borderColor: "rgba(26, 57, 77,1)",
        },
      },
      // {
      //   name: "",
      //   type: "bar",
      //   yAxisIndex: 1,
      //   barGap: "-100%",
      //   data: [120, 120, 120, 120],
      //   barWidth: isBig ? 40 : 10,
      //   z: 0,
      //   itemStyle: {
      //     color: "none",
      //     borderColor: "rgba(172,191,188,0.4)",
      //     borderWidth: 1,
      //     borderRadius: 0,
      //   },
      // },
    ],
  };
};

/**
 * 获取漏斗图配置项
 * @param data 数据
 * @param isBig 是否是 BIG(放大) 尺寸
 * @param option 配置项(可以自己传入配置，修改函数)
 * */
export const getFunnelOption = (
  data,
  isBig = false,
  option = { seriesName: "漏斗图" }
) => {
  return {
    color,
    tooltip: {
      ...tooltip,
      trigger: "item",
      textStyle: {
        color: "#ffffff",
        fontSize: isBig ? bigFontSize : defaultFontSize,
      },
      formatter: option.toolTipFormatter ? option.toolTipFormatter : null,
    },
    legend: {
      show: false,
      data: data.data.map((elm) => elm.name), //["Show", "Click", "Visit", "Inquiry", "Order"],
      textStyle: {
        color: "#ffffff",
        fontSize: isBig ? bigFontSize : defaultFontSize,
      },
    },
    series: [
      {
        name: option.seriesName,
        type: "funnel",
        left: "10%",
        top: "0",
        bottom: "0",
        width: "80%",
        min: 0,
        max: 100,
        minSize: "0%",
        maxSize: "100%",
        sort: "descending",
        gap: 2,
        label: {
          show: true,
          position: "inside",
          formatter: option.seriesLabelFormatter
            ? option.seriesLabelFormatter
            : null,
        },
        labelLine: {
          length: 10,
          lineStyle: {
            width: 1,
            type: "solid",
          },
        },
        itemStyle: {
          borderColor: "#fff",
          borderWidth: 1,
        },
        emphasis: {
          label: {
            fontSize: isBig ? bigFontSize : defaultFontSize,
          },
        },
        data: data.data,
      },
    ],
  };
};

/**
 * 获取折线图配置项
 * @param {Object} data 数据
 * @param {Boolean} isBig 是否大屏
 * @param {Object} option 配置项(可以自己传入配置，修改函数)
 * */
export const getLineChartOption = (data, isBig, option) => {
  let seriesData = [];
  let legendData = [];
  if (option.seriesDataList?.length) {
    legendData = option.seriesDataList.map((elm) => elm.name);
    option.seriesDataList.forEach((item, index) => {
      const baseObj = {
        name: item.name,
        data: data.data.map((elm) => elm[item.dataKey]),
        type: "line",
        smooth: true,
        symbol:
          "image://data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAQ5JREFUOE+1la1OQ0EQRs8kCFIQdVCCxIBpCK1AInkDHC+B4QkwvASub4GsaE0NGCRpKhGFVDQZ+Mjem9vNbkphmWTMfjNnd3b2x0iYuxuwH7wNbIewBfAGzORm5nG6ElfM3QU6AXZSkzXG3oEnMxO8thWgux8DR2tAsfxiZs/VYA38Jazi1NBvYCizv+HK4vCRyrfQgIsf7Nm6+bSnjwIeAGeZaGnXQDfoE+ABmGbixwKeAoeJAMHuv3w30ubATQb6KqDKjZPEuAXOMysZAncJbS7gJbCVEAdAKwP8AK4S2vJfgMVLLt6UDtAreWx0W8od7OJXryq16OPwR2j6+WpAyz2wDagape7vARt9AZ+G3HmhiKS3xwAAAABJRU5ErkJggg==",
        symbolSize: 10,
        showSymbol: false, // 是否显示 symbol, 如果 false 则只有在 tooltip hover 的时候显示。

        // 设置高亮样式
        emphasis: {
          focus: "none",
          itemStyle: { color: "white" },
        },
        label: {
          show: true,
          position: "top",
          distance: 10,
          color: "#ffffff",
          fontSize: isBig ? bigFontSize : defaultFontSize,
        },
      };

      const itemStyle = LineItemColorList[index % LineItemColorList.length];

      /**主线条样式*/
      const mainLine = {
        ...baseObj,
        xAxisIndex: 0,
        z: 3,
        lineStyle: {
          shadowColor: itemStyle.mainLineStyle.shadowColor,
          shadowBlur: 20,
          shadowOffsetY: 0,
          width: 1,
          color: itemStyle.mainLineStyle.color,
        },
      };
      /**辅助线条样式*/
      const assistantLine = {
        ...baseObj,
        xAxisIndex: 1,
        z: 0,
        lineStyle: {
          shadowColor: itemStyle.assistantLineStyle.shadowColor,
          shadowBlur: 3,
          shadowOffsetY: 10,
          width: 3,
          color: itemStyle.assistantLineStyle.color,
        },
        areaStyle: itemStyle.assistantLineStyle.areaStyle,
      };
      seriesData.push(mainLine, assistantLine);
    });
  }

  return {
    title: {
      text: option.title || "",
      left: "5%",
      top: "8%",
      textStyle: {
        color: "#D3F8F2",
        fontSize: isBig ? bigFontSize : defaultFontSize,
      },
    },
    grid: {
      ...grid,
      left: "12%",
      top: "25%",
      width: "82%",
      height: "55%",
    },
    legend: {
      top: "4%",
      icon: "circle",
      itemWidth: 8,
      itemHeight: 8,
      textStyle: {
        color: "#90979c",
        fontSize: isBig ? bigFontSize : defaultFontSize,
        lineHeight: 20,
      },
      data: legendData || [],
    },
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
        shadowStyle: { opacity: 0.2 },
      },
      backgroundColor: "rgba(0,0,0,1)",
      borderWidth: 1,
      borderColor: "#999999",
      textStyle: {
        color: "#ffffff",
        fontSize: isBig ? bigFontSize : defaultFontSize,
        // lineHeight: 156,
      },
      formatter: option.toolTipFormatter ? option.toolTipFormatter : null,
    },
    xAxis: [
      {
        type: "category",
        axisLine: {
          show: false,
          lineStyle: {
            color: "#435459",
          },
        },
        axisTick: {
          show: false,
        },
        splitLine: {
          show: false,
        },
        axisLabel: {
          color: "#ffffff",
          fontSize: isBig ? bigFontSize : defaultFontSize,
          interval: 0,
          padding: [0, 0, 0, 0],
        },
        data: data.data.map((item) => item.name),
      },
      {
        axisLine: {
          show: false,
          lineStyle: {
            color: "rgba(0,0,0,0)",
          },
        },
        data: [],
      },
    ],
    yAxis: {
      type: "value",
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      splitLine: {
        show: true,
        lineStyle: {
          type: [2, 2],
          dashOffset: 5,
          color: ["rgba(255, 255, 255, 1)"],
          opacity: 1,
          width: 0.3,
        },
      },
      axisLabel: {
        color: "#8B9EA4",
        fontSize: isBig ? bigFontSize : defaultFontSize,
      },
    },
    series: seriesData,
  };
};

/**
 * 获取柱状图配置项  柱子顶上带正方形的  每个x坐标只能对应有一个柱子
 * @param {Object} data 数据
 * @param {Boolean} isBig 是否大屏
 * @param {Object} option 配置项(可以自己传入配置，修改函数)
 * */
export const getBarChartOptionOfSquare = (data, isBig, option) => {
  return {
    title: {
      ...title,

      left: "5%",
      top: "8%",
      textStyle: {
        color: "#fff",
        fontSize: isBig ? bigFontSize : defaultFontSize,
      },
      text: option.title || "",
    },
    grid: {
      ...grid,
      left: "12%",
      top: "25%",
      width: "82%",
      height: "55%",
    },
    tooltip: {
      ...tooltip,
      trigger: "axis",
      axisPointer: {
        type: "shadow",
        shadowStyle: { opacity: 1 },
      },
      textStyle: {
        color: "#ffffff",
        fontSize: isBig ? bigFontSize : defaultFontSize,
      },
      formatter: option.toolTipFormatter ? option.toolTipFormatter : null,
    },
    xAxis: [
      {
        type: "category",
        interval: 0,
        axisLine: {
          show: false,
          lineStyle: {
            color: "#435459",
          },
        },
        axisTick: {
          show: false,
        },
        splitLine: {
          show: false,
        },
        axisLabel: {
          color: "#ffffff",
          fontSize: isBig ? bigFontSize : defaultFontSize,
          interval: isBig ? 0 : 1,
          padding: [0, 0, 0, 0],
        },
        data: data.data.map((item) => item.name),
      },
      {
        axisLine: {
          show: false,
          lineStyle: {
            color: "rgba(0,0,0,0)",
          },
        },
        data: [],
      },
    ],
    yAxis: {
      type: "value",

      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      splitLine: {
        show: true,
        lineStyle: {
          type: [2, 2],
          dashOffset: 5,
          color: ["rgba(255, 255, 255, 1)"],
          opacity: 1,
          width: 0.3,
        },
      },
      axisLabel: {
        color: "#8B9EA4",
        fontSize: isBig ? bigFontSize : defaultFontSize,
      },
    },
    series: [
      {
        name: option.seriesName || "",
        data: data.data.map((item) => item.value),
        type: "bar",
        barWidth: isBig ? 30 : 4,
        stack: "b",
        z: 3,
        yAxisIndex: 0,
        showBackground: false,
        backgroundStyle: {
          color: "rgba(180, 180, 180, 0.2)",
        },
        label: {
          show: true,
          position: "top",
          distance: isBig ? 50 : 15,
          color: "#ffffff",
          fontSize: isBig ? bigFontSize : defaultFontSize,
          formatter: option.seriesFormatter ? option.seriesFormatter : null,
        },
        itemStyle: {
          borderRadius: 2,
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: "#19FFC6" },
            { offset: 1, color: "#33AAFF" },
          ]),
        },
      },
      {
        type: "custom",
        renderItem: (params, api) => {
          const categoryIndex = api.value(0);

          const categoryData = api.value(1);

          const basicsCoord = api.coord([categoryIndex, categoryData]);

          const topBasicsYAxis = basicsCoord[1];

          const basicsXAxis = basicsCoord[0];

          return {
            type: "image",
            style: {
              x: basicsXAxis - (isBig ? 20 : 4.5),
              y: topBasicsYAxis - (isBig ? 40 : 9),
              width: isBig ? 40 : 10,
              height: isBig ? 40 : 10,
              image:
                "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAOCAYAAAAfSC3RAAAAAXNSR0IArs4c6QAAAL1JREFUOE9j/P///38GMgAjSKOMdxRJWp9sXcYA18giJMLw99MHhv9//mA1hJGZhYGZX4Dhz7s3DCgaGVlYGDjVtBi+37rO8P/PbxTNjCysDJyqWgzfb18Dy6FoBKmEKfh17wZcM0iMTUkDrgmkDkMjSJCFnZ3hwbr5KDYqBCUy/Pn5Ey6GVSMzMxPDw01LUDTK+8Uw/P37j0YayXIqWYGDHuTInsQbHeAE8PEDw/+/JCYAUtIcPDpI0QRTCwDhurXXJ/EmUwAAAABJRU5ErkJggg==",
            },
          };
        },
        xAxisIndex: 1,
        data: data.data.map((item) => item.value),
      },
      {
        type: "bar",
        barWidth: isBig ? 50 : 32,
        xAxisIndex: 1,
        barGap: "-220%",
        data: data.data.map((item) => item.value),
        // 设置高亮样式
        emphasis: {
          focus: "none",
          itemStyle: { color: "rgba(255,255,255,0.8)" },
        },
        itemStyle: {
          color: "rgba(122,140,153,0.6)",
          opacity: 0.1,
        },
        z: 0,
      },
    ],
  };
};

/**
 * 普通柱状图，根据传入的数据生成每一个x坐标对应柱子数量
 * @param {Object} data 数据
 * @param {Boolean} isBig 是否大屏
 * @param {Object} option 配置项(可以自己传入配置，修改函数)
 * */
export const getBarChartOptionOfSeriesData = (data, isBig, option) => {
  /**
   * color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: "#40AEFE" },
          { offset: 1, color: "#25567A" },
        ]),
   * */ 
  let seriesData = [];
  if (option.seriesDataList) {
    option.seriesDataList.forEach((item) => {
      const itemData = data.data.map((elm) => elm[item.dataKey]);
      const mainBar = {
        name: item.name,
        data: itemData,
        type: "bar",
        // xAxisIndex: 0,
        barWidth: isBig ? 10 : 4,
        barGap: 2,
        label: {
          show: true,
          position: "top",
          distance: 15,
          color: "#ffffff",
          fontSize: isBig ? bigFontSize : defaultFontSize,
          formatter: option.seriesFormatter ? option.seriesFormatter : null,
        },
        itemStyle: {
          borderRadius: 0,
          // color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          //   { offset: 0, color: "#40AEFE" },
          //   { offset: 1, color: "#25567A" },
          // ]),
        },
      };
      const assistantBar = {
        name: item.name,
        type: "bar",
        xAxisIndex: 1,
        z: 2,
        data: itemData,
        // 设置高亮样式
        emphasis: {
          focus: "none",
          itemStyle: { color: "rgba(255,255,255,0.8)" },
        },
        itemStyle: {
          color: "rgba(122,140,153,0.6)",
          opacity: 0.1,
        },
      };

      seriesData.push(mainBar,assistantBar);
    });
  }
  console.log('seriesDatra -----------  ', seriesData)
  return {
    color: color,
    title: {
      ...title,
      text: option.title || "",
      left: "5%",
      top: "8%",
      textStyle: {
        color: "#D3F8F2",
        fontSize: isBig ? bigFontSize : defaultFontSize,
      },
    },
    grid: {
      ...grid,
      left: "12%",
      top: "25%",
      width: "82%",
      height: "55%",
    },
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
        shadowStyle: { opacity: 0.5 },
      },
      backgroundColor: "rgba(0,0,0,1)",
      borderWidth: 1,
      borderColor: "#ffffff",
      textStyle: {
        color: "#ffffff",
        fontSize: isBig ? bigFontSize : defaultFontSize,
      },
      formatter: option.toolTipFormatter ? option.toolTipFormatter : null,
    },
    xAxis: [
      {
        type: "category",
        interval: 0,
        axisLine: {
          show: false,
          lineStyle: {
            color: "#435459",
          },
        },
        axisTick: {
          show: false,
        },
        splitLine: {
          show: false,
        },
        axisLabel: {
          color: "#ffffff",
          fontSize: isBig ? bigFontSize : defaultFontSize,
          interval: isBig ? 0 : 1,
          padding: [0, 0, 0, 0],
        },
        data: data.data.map((item) => item.name),
      },
      {
        axisLine: {
          show: false,
          lineStyle: {
            color: "rgba(0,0,0,0)",
          },
        },
        data: [],
      },
    ],
    yAxis: {
      type: "value",
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      splitLine: {
        show: true,
        lineStyle: {
          type: [2, 2],
          dashOffset: 5,
          color: ["rgba(255, 255, 255, 1)"],
          opacity: 1,
          width: 0.3,
        },
      },
      axisLabel: {
        color: "#8B9EA4",
        fontSize: isBig ? bigFontSize : defaultFontSize,
      },
    },
    series: seriesData,
  };
};
