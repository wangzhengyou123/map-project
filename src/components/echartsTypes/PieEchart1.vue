<template>
  <div
    class="pie-echarts1"
    :class="{
      'big-echarts-container': isBig,
    }"
  >
    <div class="pie-chat-wrap">
      <div class="pie-chat" v-if="showPie">
        <m-pie
          ref="pie"
          :data="option.data"
          :delay="3000"
          :colors="option.color"
          :opacity="0.6"
          class="pieCanvas"
        >
          <template v-slot:default="slotProps">
            <div class="pieCanvas-content">
              <div class="pieCanvas-content-value">
                <mCountTo
                  :startVal="0"
                  :endVal="getNumber(slotProps)"
                  :decimals="2"
                  :duration="1000"
                  :autoplay="true"
                ></mCountTo>
                %
              </div>
              <div class="pieCanvas-content-name">
                {{ slotProps.data.name }}
              </div>
            </div>
          </template>
        </m-pie>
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
            <span class="unit">{{ unit || '未传入unit props' }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref, defineProps } from "vue";
  import mPie from "@/components/mPie/index.vue";
  import mCountTo from "@/components/mCountTo/index.js";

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
    unit: {
      type: String,
      default: '%'
    }
  });

  const pie = ref(null);

  function getNumber(slotProps) {
    return Number(
      ((slotProps.data.value / slotProps.data.count) * 100).toFixed(2)
    );
  }
</script>

<style lang="scss" scoped>
  .pie-echarts1 {
    width: 100%;
    height: 100%;
    .pie-chat-wrap {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
    }
    // 饼图
    .pie-chat {
      pointer-events: all;
      position: relative;
      width: 60%;
      height: 80%;
      flex-shrink: 0;
      .pieCanvas {
        width: 100%;
        pointer-events: all;
      }
      .pieCanvas-content {
        width: 100%;
        height: 100%;
        margin-bottom: 30px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        color: #fff;
        font-size: 12px;
        &-value {
          font-size: 15px;
          font-weight: bold;
          text-shadow: 0 0 10px rgb(0 0 0);
        }
        &-name {
          width: 100%;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          color: #fff;
          font-size: 12px;
          text-align: center;
        }
      }
    }
    // 饼图3d legend
    .pie-legend {
      flex: 1 1 auto;
      display: flex;
      flex-direction: column;
      justify-content: center;
      // align-items: center;
      flex-wrap: wrap;
      padding: 20px 0 20px 0.5vw;
      box-sizing: border-box;
      max-height: 100%;
      // overflow: auto;
      &-item {
        display: flex;
        align-items: center;
        flex-wrap: nowrap;
        box-sizing: border-box;
        margin-bottom: 0.2vw;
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
  .big-echarts-container {
    justify-content: center;
    .pie-chat {
      width: 60%;
      height: 100%;
      margin-right: 1vw;
      .pieCanvas {
        margin-top: 10%;
        height: 80%;
      }
      .pieCanvas-content {
        font-size: 1vw;
        &-value {
          font-size: 1.4vw;
        }
        &-name {
          font-size: 1.4vw;
        }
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
</style>
