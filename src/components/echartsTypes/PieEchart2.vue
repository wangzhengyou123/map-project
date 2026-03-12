<template>
  <div
    class="pie-echarts2"
    :class="{
      'big-echarts-container': isBig,
    }"
  >
    <div class="population-proportion" v-if="showPie">
      <div class="population-proportion-chart">
        <v-chart ref="vChart" :option="childOption" :autoresize="true" />
        <div class="label-name">{{ title }}</div>
      </div>
      <div class="pie-legend">
        <div
          class="pie-legend-item"
          v-for="(item, index) in option.data"
          :key="index"
        >
          <div class="icon" :style="item.itemStyle || {}"></div>
          <div class="name">{{ item.name }}</div>
          <div class="value">
            {{ item.value }}
            <span class="unit">{{ unit || "未传入unit props" }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { defineProps } from "vue";
  import VChart from "vue-echarts";
  import { getPieOption } from "@/utils/echartsOptions";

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
    unit: {
      type: String,
      default: "%",
    },
  });
  const childOption = getPieOption(props.option, props.isBig, {});
</script>

<style lang="scss" scoped>
  .pie-echarts2 {
    width: 100%;
    height: 100%;
    .population-proportion {
      display: flex;
      align-items: center;
      height: 100%;
      &-chart {
        position: relative;
        flex-shrink: 0;
        width: 50%;
        height: 100%;
        margin-left: 15px;
        background: url("~@/assets/images/pie/pie-zs-bg.png") center
          no-repeat;
        background-size: contain;
        .label-name {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 72px;
          height: 72px;
          margin-left: -36px;
          margin-top: -36px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          color: #c4e3fd;
          text-align: center;
        }
        &:after {
          position: absolute;
          left: 50%;
          top: 50%;
          z-index: -1;
          margin-left: -36px;
          margin-top: -36px;
          content: "";
          width: 72px;
          height: 72px;
          background: url("~@/assets/images/pie/pie-mid-circle.png") no-repeat;
          background-size: cover;
          animation: rotate360Animate 2s linear infinite;
        }
      }
      .pie-legend {
        flex: 1 1 auto;
        display: flex;
        flex-direction: column;
        justify-content: center;
        // align-items: center;
        flex-wrap: wrap;
        padding: 20px 0 20px 0.5vw;
        &-item {
          display: flex;
          align-items: center;
          flex-wrap: nowrap;
          box-sizing: border-box;
          margin-bottom: 0.1vw;
          &:last-child {
            margin-bottom: 0;
          }
          .icon {
            width: 10px;
            height: 10px;
            border-radius: 10px;
            border: 2px solid #17e6c3;
            box-sizing: border-box;
            margin-right: 10px;
          }
          .name {
            font-weight: 500;
            font-size: 12px;
            color: #ffffff;
          }
          .value {
            display: flex;
            flex-wrap: nowrap;
            align-items: flex-end;
            justify-content: flex-end;
            width: 80px;
            text-align: right;

            font-weight: bold;
            color: #ffffff;
            font-family: D-DIN;
            font-weight: bold;
            font-size: 16px;
            .unit {
              font-family: D-DIN;
              font-weight: 400;
              font-size: 10px;
              color: #ffffff;
              opacity: 0.5;
              padding-left: 10px;
            }
          }
        }
      }
    }
  }
  .big-echarts-container {
    .population-proportion {
      justify-content: center;
      .population-proportion-chart {
        width: 60%;
        height: 100%;
        margin-right: 1vw;
        position: relative;
        background: url("~@/assets/images/pie/pie-zs-bg.png");
        background-position: center;
        background-size: 100%;
        .label-name {
          width: 15vw;
          left: 35%;
          font-size: 1.4vw;
        }
        &::after {
          width: 15vw;
          height: 15vw;
          z-index: 0;
          margin-left: -7.5vw;
          margin-top: -7.5vw;
        }
      }
      .pie-legend {
        &-item {
          margin-bottom: 1vw;
          .icon {
            width: 1vw;
            height: 1vw;
            border-radius: 50%;
          }
          .name {
            font-size: 1.4vw;
          }
          .value {
            margin-left: 1vw;
            font-size: 1.6vw;
            width: auto;
            .unit {
              font-size: 1.4vw;
            }
          }
        }
      }
    }
  }
</style>
