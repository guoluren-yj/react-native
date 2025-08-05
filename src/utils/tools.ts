import Taro from '@tarojs/taro';

/** 转换为number类型 */
export const pxTransformNumber = (num: number) => {
  return Number(Taro.pxTransform(num));
};

/**
 * 根据键值获取名称 -- 多选
 *
 * @param {any[]} list 列表
 * @param {string} keyValue 键值
 * @param {string | undefined} keyName 键名
 * @param {string | undefined} valueName 值名
 * @param {string | undefined} string 使用分割的字符串 默认为，
 * @returns
 */
export const mappingFilterMulti = (
  list: any[],
  keyValue: string | number | boolean,
  keyName?: string,
  valueName?: string,
  string?: string
) => {
  if (!list || !list.length) {
    return '';
  }
  const valueList = typeof keyValue === 'string' ? keyValue?.split(string || ',') : [];
  const obj = valueList
    ?.map((val) => list?.find((item: any) => item[keyName ? keyName : 'dataKey'] == val))
    ?.filter((item) => item);
  return obj?.map((item) => item?.[valueName ? valueName : 'dataValue'])?.join(string || ',');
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

/** 截取字符串 */
export const getSplitStr = (str: string | undefined, length: number) => {
  if (typeof str === 'string') {
    if (str.length > length) {
      return str.slice(0, length) + '...';
    }
    return str;
  }
  return '-';
};

/** 预览 */
export const goPreview = (file: API.Common.FileType) => {
  const fileType = getExtFromPathParam(file.fileUrl);
  if (['pdf'].includes(fileType)) {
    const url = encodeURIComponent(
      `https://preuploadv2.viphrm.com/filemanager/viewer.html?file=${encodeURIComponent(file.fileUrl)}&sidebar=0`
    );
    Taro.navigateTo({
      url: `/pages/common/webview/index?url=${url}`
    });
  }
  if (['jpg', 'jpeg', 'png'].includes(fileType)) {
    Taro.navigateTo({
      url: `/pages/common/webview/index?url=${file.fileUrl}`
    });
  }
  if (['doc', 'docx'].includes(fileType)) {
    const url = encodeURIComponent(
      `https://view.officeapps.live.com/op/embed.aspx?src=${file.fileUrl + '&onlyPreview=1'}}`
    );
    Taro.navigateTo({
      url: `/pages/common/webview/index?url=${url}`
    });
  }
};

/**
 * 查询按钮是否有权限
 * @param  list  权限列表
 * @param  code  权限的编码
 */
export const getPermission = (list: API.Common.PermissionListType[], code: string) =>
  list.find((ele: API.Common.PermissionListType) => ele.code === code);

/**
 * @param {*} fn 要执行的函数
 * @param {*} delay 延迟时间
 * @returns
 */

export const debounce = (fn: () => void, delay: number) => {
  // 1.定义一个定时器, 保存上一次的定时器
  let timer: any = null;

  // 2.真正执行的函数
  const _debounce = function () {
    // 取消上一次的定时器
    if (timer) {
      clearTimeout(timer);
    }
    // 延迟执行
    timer = setTimeout(() => {
      // 外部传入的真正要执行的函数
      fn();
    }, delay);
  };

  return _debounce;
};

/**
 * @param {*} obj 清空value为空的key
 * @returns
 */
export const clearObjFale = (obj: any) => {
  const keys = Object.keys(obj);
  keys.forEach((key) => {
    if (!obj[key]) {
      delete obj[key];
    }
  });

  return obj || {};
};
