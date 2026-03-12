<template>
  <div class="large-screen">
    <!-- 地图 -->
    <mapScene ref="mapSceneRef"></mapScene>
    <div class="large-screen-wrap" id="large-screen">
      <!-- 数据可视化 -->
      <m-header
        :title="pageData.title"
        :subText="pageData.subText"
        v-show="true"
      >
        <!--左侧 天气 -->
        <template v-slot:left>
          <!-- <div class="m-header-weather"><span>小雨</span><span>27℃</span></div> -->
        </template>
        <!--右侧 日期 -->
        <template v-slot:right>
          <div class="m-header-date">
            <span>{{ nowTimeStr }}</span>
          </div></template
        >
      </m-header>
      <!-- 顶部菜单 -->
      <div class="top-menu" v-show="true">
        <mMenu :default-active="state.activeIndex" @select="handleMenuSelect">
          <mMenuItem
            v-for="(item, index) in pageData.menuData.leftList"
            :index="item.index"
            >{{ item.label }}</mMenuItem
          >
          <div class="top-menu-mid-space"></div>
          <mMenuItem
            v-for="(item, index) in pageData.menuData.rightList"
            :index="item.index"
            >{{ item.label }}</mMenuItem
          >
        </mMenu>
      </div>
      <!-- 顶部统计卡片 -->
      <div class="top-count-card">
        <!-- <template v-if="state.activeIndex == '1'">
          <mCountCard
            v-for="(item, index) in state.totalView"
            :info="item"
            :key="index"
          ></mCountCard>
        </template> -->
        <!-- <TopCardOne v-if="state.activeIndex == '1'" />
        <TopCardTwo v-if="state.activeIndex == '2'" />
        <TopCardThree v-if="state.activeIndex == '3'" /> -->
      </div>
      <!-- 左边布局 图表 -->
      <div class="left-wrap">
        <div class="left-wrap-3d">
          <LeftOne
            v-show="state.activeIndex == '1'"
            :activeIndex="state.activeIndex"
          />
          <LeftTwo
            v-show="state.activeIndex == '2'"
            :activeIndex="state.activeIndex"
          />
          <LeftThree
            v-show="state.activeIndex == '3'"
            :activeIndex="state.activeIndex"
          />
        </div>
      </div>
      <!-- 右边布局 图表 -->
      <div class="right-wrap" v-show="true">
        <div class="right-wrap-3d">
          <RightOne
            v-show="state.activeIndex == '1'"
            :activeIndex="state.activeIndex"
          />
          <RightTwo
            v-show="state.activeIndex == '2'"
            :activeIndex="state.activeIndex"
          />
          <RightThree
            v-show="state.activeIndex == '3'"
            :activeIndex="state.activeIndex"
          />
        </div>
      </div>
      <!-- 底部托盘 -->
      <div class="bottom-tray">
        <!-- svg线条动画 -->
        <mSvglineAnimation
          class="bottom-svg-line-left"
          :width="721"
          :height="57"
          color="#30DCFF"
          :strokeWidth="2"
          :dir="[0, 1]"
          :length="50"
          path="M1 56.6105C1 31.5123 185.586 10.0503 451.904 1.35519C458.942 1.12543 465.781 4.00883 470.505 9.22964L484.991 25.2383C487.971 28.4775 492.938 30.4201 498.254 30.4201H720.142"
        ></mSvglineAnimation>
        <mSvglineAnimation
          class="bottom-svg-line-left bottom-svg-line-right"
          :width="721"
          :height="57"
          color="#30DCFF"
          :strokeWidth="2"
          :dir="[0, 1]"
          :length="50"
          path="M1 56.6105C1 31.5123 185.586 10.0503 451.904 1.35519C458.942 1.12543 465.781 4.00883 470.505 9.22964L484.991 25.2383C487.971 28.4775 492.938 30.4201 498.254 30.4201H720.142"
        ></mSvglineAnimation>
        <!-- 做箭头 -->
        <div class="bottom-tray-arrow">
          <img src="@/assets/images/bottom-menu-arrow-big.svg" alt="" />
          <img src="@/assets/images/bottom-menu-arrow-small.svg" alt="" />
        </div>
        <!-- 底部菜单 -->
        <div class="bottom-menu">
          <!-- <div
            class="bottom-menu-item"
            :class="{ 'is-active': state.bottomMenuStatus.bar }"
            @click="changeMenu('bar')"
          >
            <span>柱状图</span>
          </div>

          <div
            class="bottom-menu-item"
            :class="{ 'is-active': state.bottomMenuStatus.point }"
            @click="changeMenu('point')"
          >
            <span>告警点位</span>
          </div>
          <div
            class="bottom-menu-item"
            :class="{ 'is-active': state.bottomMenuStatus.path }"
            @click="changeMenu('path')"
          >
            <span>轨道路线</span>
          </div>
          <div
            class="bottom-menu-item"
            :class="{ 'is-active': state.bottomMenuStatus.hotmap }"
            @click="changeMenu('hotmap')"
          >
            <span>热力图</span>
          </div> -->
        </div>
        <!-- 右箭头 -->
        <div class="bottom-tray-arrow is-reverse">
          <img src="@/assets/images/bottom-menu-arrow-big.svg" alt="" />
          <img src="@/assets/images/bottom-menu-arrow-small.svg" alt="" />
        </div>
      </div>
      <!-- 雷达 -->
      <!-- <div class="bottom-radar">
        <mRadar></mRadar>
      </div> -->
      <!-- 左右装饰线 -->
      <div class="large-screen-left-zsline"></div>
      <div class="large-screen-right-zsline"></div>
    </div>

    <!-- loading动画 -->
    <div class="loading">
      <div class="loading-text">
        <span style="--index: 1">L</span>
        <span style="--index: 2">O</span>
        <span style="--index: 3">A</span>
        <span style="--index: 4">D</span>
        <span style="--index: 5">I</span>
        <span style="--index: 6">N</span>
        <span style="--index: 7">G</span>
      </div>
      <div class="loading-progress">
        <span class="value">{{ state.progress }}</span>
        <span class="unit">%</span>
      </div>
    </div>
    <echartsDialog ref="echartsDialogRef" />
  </div>
</template>
<script setup>
  import { formatterTime, getJsonData } from "@/utils/index.js";
  import echartsDialog from "@/components/echartsDialog/echartsDialog.vue";
  import { shallowRef, ref, reactive, onMounted, onBeforeUnmount } from "vue";
  import mapScene from "./map.vue";
  import mHeader from "@/components/mHeader/index.vue";
  import mCountCard from "@/components/mCountCard/index.vue";
  import mMenu from "@/components/mMenu/index.vue";
  import mRadar from "@/components/mRadar/index.vue";
  import mMenuItem from "@/components/mMenuItem/index.vue";
  import mSvglineAnimation from "@/components/mSvglineAnimation/index.vue";
  import TopCardOne from "@/components/TopCards/TopCardOne.vue";
  import TopCardTwo from "@/components/TopCards/TopCardTwo.vue";
  import TopCardThree from "@/components/TopCards/TopCardThree.vue";

  import LeftOne from "./components/LeftWrap3D/LeftOne.vue";
  import LeftTwo from "./components/LeftWrap3D/LeftTwo.vue";
  import LeftThree from "./components/LeftWrap3D/LeftThree.vue";

  import RightOne from "./components/RightWrap3D/RightOne.vue";
  import RightTwo from "./components/RightWrap3D/RightTwo.vue";
  import RightThree from "./components/RightWrap3D/RightThree.vue";

  import { Assets } from "./assets.js";
  import emitter from "@/utils/emitter";
  import gsap from "gsap";
  import autofit from "autofit.js";
  import infoData from "./map/infoData.js";
  import barData from "./map/barData.js";
  import * as pathPointData from "./map/pathPointData.js";
  const assets = shallowRef(null);
  const mapSceneRef = ref(null);

  const loadingSuccess = ref(false);

  const state = reactive({
    // 进度
    progress: 0,
    // 当前顶部导航索引
    activeIndex: "1",
    // 卡片统计数据
    totalView: [
      {
        icon: "xiaoshoujine",
        zh: "PV",
        en: "",
        value: 24533,
        unit: "",
      },
      {
        icon: "zongxiaoliang",
        zh: "收藏加购率",
        en: "",
        value: "56.32%",
        unit: "",
      },
      {
        icon: "guanzhu",
        zh: "UV",
        en: "",
        value: 4253,
        unit: "",
      },
      {
        icon: "guanzhu",
        zh: "新增关注数",
        en: "",
        value: 235,
        unit: "",
      },
    ],
    bottomMenuIndex: 0,
    bottomMenuStatus: {
      bar: true,
      point: false,
      path: false,
      hotmap: false,
    },
  });

  /**从线上读取的页面配置*/
  const pageData = ref({
    title: "",
    subText: "",
    menuData: {
      leftList: [],
      rightList: [],
    },
  });
  /**日期时间字符串*/
  const nowTimeStr = ref("");
  /**日期时间定时器对象*/
  const nowTimer = ref(null);

  // 图表弹窗dom
  const echartsDialogRef = ref(null);
  onMounted(() => {
    // 获取页面配置数据
    getPageConfig();
    // 开始运行时间
    handleRunTime();
    // 监听图表放大
    emitter.$on("showEchartDialog", handleShowEchartDialog);
    // 监听地图播放完成，执行事件
    emitter.$on("mapPlayComplete", handleMapPlayComplete);
    // 自动适配
    assets.value = autofit.init({
      dh: 1080,
      dw: 1920,
      el: "#large-screen",
      resize: true,
    });
    // 初始化资源
    initAssets(async () => {
      // 加载地图
      emitter.$emit("loadMap", assets.value);
      // 隐藏loading
      await hideLoading();
      // 播放场景
      await mapSceneRef.value.play();
    });
  });
  onBeforeUnmount(() => {
    emitter.$off("mapPlayComplete", handleMapPlayComplete);
    emitter.$off("showEchartDialog", handleShowEchartDialog);
    if (nowTimer.value) {
      clearInterval(nowTimer.value);
    }
  });

  /**
   * 通过fetch获取页面配置
   * */
  const getPageConfig = async () => {
    const jsonData = await getJsonData("/jsongConfig/pageJson.json");
    if (jsonData) {
      pageData.value = jsonData;
    }
  };

  /**
   * 运行时间函数
   * */
  const handleRunTime = () => {
    nowTimer.value = setInterval(() => {
      nowTimeStr.value = formatterTime(new Date());
    }, 1000);
  };
  // 初始化加载资源
  function initAssets(onLoadCallback) {
    assets.value = new Assets();
    // 资源加载进度
    let params = {
      progress: 0,
    };
    assets.value.instance.on("onProgress", (path, itemsLoaded, itemsTotal) => {
      let p = Math.floor((itemsLoaded / itemsTotal) * 100);
      gsap.to(params, {
        progress: p,
        onUpdate: () => {
          state.progress = Math.floor(params.progress);
        },
      });
    });
    // 资源加载完成
    assets.value.instance.on("onLoad", () => {
      onLoadCallback && onLoadCallback();
    });
  }

  // 隐藏loading
  async function hideLoading() {
    return new Promise((resolve, reject) => {
      console.log("mapSceneRef.value ----------  ", mapSceneRef.value);
      // 控制组件显示
      loadingSuccess.value = true;
      let tl = gsap.timeline();
      tl.to(".loading-text span", {
        y: "200%",
        opacity: 0,
        ease: "power4.inOut",
        duration: 2,
        stagger: 0.2,
      });
      tl.to(
        ".loading-progress",
        { opacity: 0, ease: "power4.inOut", duration: 2 },
        "<"
      );
      tl.to(
        ".loading",
        {
          opacity: 0,
          ease: "power4.inOut",
          onComplete: () => {
            resolve();
          },
        },
        "-=1"
      );
    });
  }

  function handleMenuSelect(index) {
    state.activeIndex = index;
    console.log("activeIndex", state.activeIndex, typeof state.activeIndex);
    handleMapPlayComplete();
  }
  // 地图开始动画播放完成
  function handleMapPlayComplete() {
    let tl = gsap.timeline({ paused: false });
    let leftCards = gsap.utils.toArray(".left-card");
    let rightCards = gsap.utils.toArray(".right-card");
    let countCards = gsap.utils.toArray(".count-card");
    tl.addLabel("start", 0.5);
    tl.addLabel("menu", 0.5);
    tl.addLabel("card", 1);
    tl.addLabel("countCard", 3);
    tl.to(
      ".m-header",
      { y: 0, opacity: 1, duration: 1.5, ease: "power4.out" },
      "start"
    );
    tl.to(
      ".bottom-tray",
      { y: 0, opacity: 1, duration: 1.5, ease: "power4.out" },
      "start"
    );
    tl.to(
      ".top-menu",
      {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: "power4.out",
      },
      "-=1"
    );

    tl.to(
      ".bottom-radar",
      { y: 0, opacity: 1, duration: 1.5, ease: "power4.out" },
      "-=2"
    );
    tl.to(
      ".top-count-card",
      {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: "power4.out",
      },
      "-=3"
    );
    tl.to(
      leftCards,
      { x: 0, opacity: 1, stagger: 0.2, duration: 1.5, ease: "power4.out" },
      "card"
    );
    tl.to(
      rightCards,
      { x: 0, opacity: 1, stagger: 0.2, duration: 1.5, ease: "power4.out" },
      "card"
    );
    tl.to(
      countCards,
      {
        y: 0,
        opacity: 1,
        stagger: 0.2,
        duration: 1.5,
        ease: "power4.out",
      },
      "card"
    );
  }
  // 创建柱状图
  function createBar() {
    let data = barData.filter((item, index) => index < 17);
    emitter.$emit("createBar", data);
  }
  // 创建动态点位
  function createPoint() {
    emitter.$emit("createPoint", infoData);
  }
  // 创建路径
  function createPath() {
    // 请求路径，渲染线条
    let path1 = pathPointData.path1;
    let path2 = pathPointData.path2;
    // 创建路径
    emitter.$emit("createPath", path1);
    emitter.$emit("createPath", path2);
  }
  // 创建热力图
  function createHeatmap() {
    emitter.$emit("createHeatmap");
  }
  function changeMenu(type) {
    state.bottomMenuStatus[type] = !state.bottomMenuStatus[type];
    // bottomMenuStatus:{
    //   bar:true,
    //   point:false,
    //   path:false,
    //   hotmap:false
    // }
    // 销毁柱状图
    // emitter.$emit("destroyBar");
    // 销毁动态点位
    // emitter.$emit("destroyPoint");
    // 销毁路径
    // emitter.$emit("destroyPath");
    // 销毁热力图
    // emitter.$emit("destroyHeatmap");
    const destroyActions = {
      bar: () => {
        emitter.$emit("destroyBar");
      },
      point: () => {
        emitter.$emit("destroyPoint");
      },
      path: () => {
        emitter.$emit("destroyPath");
      },
      hotmap: () => {
        emitter.$emit("destroyHeatmap");
      },
    };
    const createActions = {
      bar: () => {
        createBar();
      },
      point: () => {
        createPoint();
      },
      path: () => {
        createPath();
      },
      hotmap: () => {
        createHeatmap();
      },
    };
    // 创建
    if (state.bottomMenuStatus[type]) {
      if (createActions[type]) {
        createActions[type]();
      }
    } else {
      // 销毁
      if (destroyActions[type]) {
        destroyActions[type]();
      }
    }
  }

  // 放大图表
  function handleShowEchartDialog(data) {
    echartsDialogRef.value?.showDialog(data);
  }
</script>

<style lang="scss">
  @use "~@/assets/style/home.scss";
  .m-header-weather,
  .m-header-date {
    span {
      padding-right: 10px;
      color: #c4f3fe;
      font-size: 14px;
    }
  }
  .top-menu {
    position: absolute;
    left: 0px;
    right: 0px;
    top: 40px;
    z-index: 3;
    display: flex;
    justify-content: center;
    .top-menu-mid-space {
      width: 1315px; //800px;
    }
  }
  .bottom-radar {
    position: absolute;
    right: 500px;
    bottom: 100px;
    z-index: 3;
  }
  .main-btn-group {
    display: flex;
    left: 50%;
    transform: translateX(-50%);
    bottom: 10px;
    z-index: 999;
    &.disabled {
      pointer-events: none;
    }
    .btn {
      margin-right: 10px;
    }
  }
  .bottom-svg-line-left,
  .bottom-svg-line-right {
    position: absolute;
    right: 50%;
    width: 721px;
    height: 57px;
    margin-right: -5px;
    bottom: -21px;
  }
  .bottom-svg-line-right {
    transform: scaleX(-1);
    left: 50%;
    right: inherit;
    margin-right: inherit;
    margin-left: -5px;
  }
  /* 初始化动画开始位置 */
  .m-header {
    transform: translateY(-100%);
    opacity: 0;
  }
  .top-menu {
    transform: translateY(-250%);
    opacity: 0;
  }
  .count-card {
    transform: translateY(150%);
    opacity: 0;
  }
  .left-card {
    transform: translateX(-150%);
    opacity: 0;
  }
  .right-card {
    transform: translateX(150%);
    opacity: 0;
  }
  .bottom-tray {
    transform: translateY(100%);
    opacity: 0;
  }
  .bottom-radar {
    transform: translateY(100%);
    opacity: 0;
  }
</style>
