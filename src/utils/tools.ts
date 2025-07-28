import Taro from '@tarojs/taro';

/** 转换为number类型 */
export const pxTransformNumber = (num: number) => {
  return Number(Taro.pxTransform(num));
};

/** 通过value获取通用字典文案 */
export const getTextByDict = (
  options: any[],
  value: string | number | boolean,
  opts?: {
    keyAlias?: string;
    valueAlias?: string;
  }
) => {
  if (!(value != null && options?.length)) {
    return '';
  }
  const target = options.find((item) => `${item[opts?.keyAlias ? opts.keyAlias : 'dataKey']}` === value);
  return target?.dataValue ?? '';
};

/** 通过value获取树字典文案 */
export const getTextByDictTree = (
  options: API.Common.DictTreeRes,
  parentId: string,
  childId: string,
  opts?: { isShowParent?: boolean; gapText?: string }
) => {
  if (!(parentId && childId && options?.length)) {
    return '';
  }
  const parent = options.find((item) => `${item.dataKey}` === `${parentId}`);
  const child = parent?.items?.find((item) => `${item.dataKey}` === `${childId}`);
  const gap = opts?.isShowParent ? opts?.gapText || ' - ' : '';
  return `${opts?.isShowParent ? parent?.dataValue : ''}${gap}${child?.dataValue || ''}`;
};

/** 小驼峰转 _ 拼接 */
export const camelToSnake = (data: string) => {
  if (!data) {
    return '';
  }
  return data.replace(/([a-z])([A-Z])/g, '$1_$2').toLowerCase();
};

/** _ 拼接 转 小驼峰 */
export const snakeToCamel = (data: string) => {
  if (!data) {
    return '';
  }
  return data.toLowerCase().replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
};

/** 提取文件地址中文件类型 */
export const getExtFromPathParam = (url: string) => {
  try {
    const match = url.match(/(?:\/|=)([^/?#]+?\.(\w+))(?:\?|#|$)/);
    return match ? match[2].toLowerCase() : '';
  } catch (e) {
    return '';
  }
};

/** 格式化树字典 */
export const formatTreeField = (data: any) => {
  return data?.map((item: any) => {
    const newItem: any = {
      value: item.dataKey,
      label: item.dataValue
    };
    if (item.items && item.items.length > 0) {
      newItem.children = formatTreeField(item.items);
    }
    return newItem;
  });
};

/** 获取当前页url */
export const getCurrentPageUrl = () => {
  let pages = Taro.getCurrentPages();
  let currentPage = pages[pages.length - 1];
  let url = currentPage.route;
  return url;
};
