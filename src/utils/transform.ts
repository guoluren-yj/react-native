export type SelectPageDataType = {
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

type SelectValueType = {
  dataKey: string;
  dataValue: string;
};

type TransferDataType = {
  selectResult: any;
  selectPageData: SelectPageDataType;
  selectValue: SelectValueType | null;
};

type Keys = keyof TransferDataType;

const transferData: TransferDataType = {
  selectResult: null,
  selectPageData: null,
  selectValue: null
};

export const setData = (key: Keys, data: any) => {
  if (transferData.hasOwnProperty(key)) {
    transferData[key] = data;
  }
};

export const getData = (key: Keys) => {
  return transferData[key];
};

export const resetData = (key: Keys) => {
  transferData[key] = null;
};
