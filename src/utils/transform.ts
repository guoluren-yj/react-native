export type selectPageDataType = {
  title: string; // 页面标题
  url: string;
  method: 'GET' | 'POST';
  params: any; // 初始参数
  searchKey: string; // 页面内搜索key
  mode: 'single' | 'multiple';
  dataKey: string; // 每个接口数据不一样，需要自定义转换参数  -- 每个接口数据的key
  dataValue: string; // 每个接口数据不一样，需要自定义转换参数  -- 每个接口数据的value
  [key: string]: any;
} | null;

export type selectPersonnelDataType = {
  title: string; // 页面标题
  url: string;
  method: 'GET' | 'POST';
  params: any; // 初始参数
  searchKey: string; // 页面内搜索key
  mode: 'single' | 'multiple';
  dataKey: string; // 每个接口数据不一样，需要自定义转换参数  -- 每个接口数据的key
  dataValue: string; // 每个接口数据不一样，需要自定义转换参数  -- 每个接口数据的value
  [key: string]: any;
} | null;

type transferDataType = {
  selectResult: any;
  selectPageData: selectPageDataType;
  selectPersonnelData: selectPersonnelDataType;
};

type keys = 'selectResult' | 'selectPageData' | 'selectPersonnelData';

const transferData: transferDataType = {
  selectResult: null,
  selectPageData: null,
  selectPersonnelData: null
};

export const setData = (key: keys, data: any) => {
  if (transferData.hasOwnProperty(key)) {
    transferData[key] = data;
  }
};

export const getData = (key: keys) => {
  return transferData[key];
};

export const resetData = (key: keys) => {
  transferData[key] = null;
};
