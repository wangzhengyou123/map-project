<template>
  <div class="m-table-container">
    <table>
      <thead>
        <tr>
          <th v-for="(columnItem, columnIndex) in column" :key="columnItem.key">
            {{ columnItem.name }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, index) in data" :key="index">
          <td v-for="columnItem in column" :key="columnItem.key">
            {{
              typeof row[columnItem.key] === "number"
                ? formatNumberToMoney(row[columnItem.key])
                : row[columnItem.key]
            }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
  // 表格公共组件
  import { ref, defineProps } from "vue";

  const props = defineProps({
    title: {
      type: String,
      default: "",
    },
    headerStyle: {
      type: Object,
      default: () => {
        return {};
      },
    },
    column: {
      type: Array,
      default: () => [],
    },
    data: {
      type: Array,
      default: () => [],
    },
  });

  function formatNumberToMoney(num) {
    if (typeof num !== "number" || num === null || num === undefined) {
      return "0";
    }
    const numStr = num.toFixed(2);
    if (numStr.endsWith(".00")) {
      return numStr.slice(0, -3);
    } else if (numStr.endsWith("0")) {
      return numStr.slice(0, -1);
    }
    const parts = numStr.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return parts.join(".");
  }
</script>

<style lang="scss" scoped>
  .m-table-container {
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    overflow: auto;
    padding-right: 0.5vw;
    display: flex;
    flex-direction: column;
    justify-content: center;
    .header {
      padding: 1vw 1vw;
      text-align: center;
      font-weight: bold;
      font-size: 1vw;
    }
    table {
      width: 100%;
      border: 1px solid #0099B5;
      /* 添加这一行 */
      border-spacing: 0;
      th {
        font-size: 1vw;
        font-weight: bold;
        color: #fff;
        font-family: "Alibaba PuHuiTi";
        font-weight: bold;
        background: -webkit-linear-gradient(rgb(234 247 255), rgb(121 191 249));
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
      td {
        font-size: 0.8vw;
        color: #fff;
        font-family: "Alibaba PuHuiTi";
        font-weight: bold;
        background: -webkit-linear-gradient(rgb(234 247 255), rgb(121 191 249));
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }

      th,
      td {
        padding: 0.3vw 0.6vw;
        text-align: center;
        border: 1px solid #0099B5;
      }
    }
  }
</style>
