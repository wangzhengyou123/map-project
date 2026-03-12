import { ElMessage } from 'element-plus'
export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
export function throttle(func, delay) {
  let timer = null
  return function (...args) {
    if (!timer) {
      func(...args)
      timer = setTimeout(() => {
        timer = null
      }, delay)
    }
  }
}

/**
 * 格式化日期时间
 * */ 
export function formatterTime(time) {
  const now = new Date(time);
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const hour = String(now.getHours()).padStart(2, "0");
  const minute = String(now.getMinutes()).padStart(2, "0");
  const second = String(now.getSeconds()).padStart(2, "0");
  return `${year}-${month}-${day} ${hour}:${minute}:${second}`;
}

/**
 * 获取线上json文件数据
 * @params {string} filePath 文件路径
 * */ 
export const getJsonData = async (filePath = '')=> {
  try {
    /**基础BaseUrl*/
  const baseUrl = window.location.origin;
  /**二级pathname*/
  const pathname = window.location.pathname;  
    const res = await fetch(baseUrl + pathname + filePath)
    if (!res.ok) {
      ElMessage.error('读取配置文件失败！！！')
      // throw new Error(`文件读取失败`)
      return false
    }
    const jsonData = await res.json()
    console.log('jsonData   ', jsonData)
    return jsonData
  } catch (error) {
    console.log('error  ', error)
    ElMessage.error('请求失败')
    return false
  }
}

/**
 * 获取指定范围的随机数
 * */ 
export const getRandomNum = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1) + min)
}
