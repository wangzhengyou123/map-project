<template>
  <div class="echarts-dialog-container">
    <el-dialog
      v-model="dialogVisible"
      width="65%"
      :before-close="handleClose"
      draggable
      destroy-on-close
    >
      <template #header>
        <div class="m-card-hd">
          <div class="m-card-hd-title">{{ title }}</div>
          <div class="m-card-hd-dot">
            <div class="dot dot1"></div>
            <div class="dot dot2"></div>
            <div class="dot dot3"></div>
          </div>
        </div>
      </template>
      <div class="body-container">
        <div class="body-echarts">
          <component
            :is="componentMap[componentName]"
            :showEchartDom="showEchartDom"
            :showCard="false"
            :isBig="true"
            :showDialog="true"
            :title="title"
          ></component>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
  import { ref, defineExpose, nextTick, markRaw } from "vue";
  import Echarts1 from "@/components/echartsComponentList/Echarts1.vue";
  import Echarts2 from "@/components/echartsComponentList/Echarts2.vue";
  import Echarts3 from "@/components/echartsComponentList/Echarts3.vue";
  import Echarts4 from "@/components/echartsComponentList/Echarts4.vue";
  import Echarts5 from "@/components/echartsComponentList/Echarts5.vue";
  import Echarts6 from "@/components/echartsComponentList/Echarts6.vue";
  import Echarts7 from "@/components/echartsComponentList/Echarts7.vue";
  import Echarts8 from "@/components/echartsComponentList/Echarts8.vue";


  const dialogVisible = ref(false);
  const showEchartDom = ref(false);
  const title = ref("");

  const componentMap = {
    Echarts1: markRaw(Echarts1),
    Echarts2: markRaw(Echarts2),
    Echarts3: markRaw(Echarts3),
    Echarts4: markRaw(Echarts4),
    Echarts5: markRaw(Echarts5),
    Echarts6: markRaw(Echarts6),
    Echarts7: markRaw(Echarts7),
    Echarts8: markRaw(Echarts8),
  };
  const componentName = ref("");

  const handleClose = (done) => {
    done();
  };
  const showDialog = (data) => {
    if (data) {
      componentName.value = data.name || "";
      title.value = data.title || "";
    }
    dialogVisible.value = true;
    console.log("弹窗收到了数据  ", data);
    nextTick(() => {
      showEchartDom.value = true;
    });
  };

  defineExpose({
    showDialog,
  });
</script>

<style lang="scss" scoped>
  .echarts-dialog-container {
    :deep(.el-dialog) {
      background-color: #000; //transparent;
    }
    .m-card-hd {
      background: url("~@/assets/images/card-titlebg.png") no-repeat;
      background-size: 100% 100%;
      width: calc(100% - 50px); //383px;
      height: 42px;

      &-title {
        position: absolute;
        left: 32px;
        color: #fff;
        font-size: 1.5vw;
        letter-spacing: 1.6px;
        font-family: "Alibaba PuHuiTi";
        font-weight: bold;
        background: -webkit-linear-gradient(rgb(234 247 255), rgb(121 191 249));
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        padding-left: 2.6vw;
        padding-bottom: 0.1vw;
      }
      &-dot {
        position: absolute;
        // left: 330px;
        right: 5%;
        top: 18px;
        display: flex;
        .dot {
          width: 4px;
          height: 4px;
          background: #04eef0;
          margin-right: 10px;
          box-shadow: 0 0 20px #04eef0;
        }
        .dot1 {
          animation: dotAnima 1s infinite;
        }
        .dot2 {
          animation: dotAnima 1s 0.3s infinite;
        }
        .dot3 {
          animation: dotAnima 1s 0.6s infinite;
        }
      }
    }
    .body-container {
      height: 65vh;
      width: 100%;
      padding-top: 20px;
      position: relative;
      .body-echarts {
        width: 100%;
        height: 100%;
        // background-color: #000000; // 13191D
        background: linear-gradient(to bottom, #000000, #13191d);
        // background-image: url('@/assets/texture/map/bg.jpg');
        // background-repeat: no-repeat;
        // background-size: 100%;
        // background-position: center;
        position: relative;
      }
    }
  }
</style>
