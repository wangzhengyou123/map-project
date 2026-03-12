/**
 * 导入public中的excel文件
 * */
export const importExcel = async (filePath = "") => {
  if (!filePath) return null;
  const xlsx = await import('xlsx')
  let url = new URL(filePath, import.meta.url).href;
  // 使用 fetch API 从 public 文件夹中获取 Excel 文件
  const response = await fetch(url);
  const arrayBuffer = await response.arrayBuffer();

  // 将 ArrayBuffer 转换为 workbook 对象
  const workbook = xlsx.read(arrayBuffer, { type: "array" });

  // 获取工作表名称
  const sheetName = workbook.SheetNames[0]; // 假设我们要读取第一个工作表

  // 将工作表转换为 JSON 格式
  const jsonData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);
  return jsonData;
};
