export type listType = {
  dataKey?: string;
  dataValue?: string;
  disabled?: boolean;
  [key: string]: any;
};

export type ModalPopupType = {
  // 数据源
  list?: listType[];
  // 展示顶部左侧取消按钮  --默认展示底部
  isHeaderCancel?: boolean;
  // 单选还是多选  -- 默认单选
  mode?: 'single' | 'multiple';
  // 默认选中数据  -- dataKey[]
  defaultSelectData?: string[] | string;
  // 顶部标题
  headerText?: string;
  [key: string]: any;
};

export type SelectPageDataType =
  | {
      title?: string; // 页面标题
      url?: string;
      method?: 'GET' | 'POST';
      params?: any; // 初始参数
      searchKey?: string; // 页面内搜索key
      mode?: 'single' | 'multiple';
      dataKey?: string; // 每个接口数据不一样，需要自定义转换参数  -- 每个接口数据的key
      dataValue?: string; // 每个接口数据不一样，需要自定义转换参数  -- 每个接口数据的value
      [key: string]: any;
    }
  | ModalPopupType
  | null;

type SelectValueType = {
  dataKey?: string;
  dataValue?: string;
};

type TransferDataType = {
  selectResult: any;
  selectPageData: SelectPageDataType;
  selectValue: SelectValueType | null;
  clueFilter: any;
  clueNeedRefresh: any;
  clientFilter: any;
  taskDetailStatusToComplete: any;
  cleanHomeFilter: any;
  cleanClueFilter: any;
  cleanClientFilter: any;
};

type Keys = keyof TransferDataType;

const transferData: TransferDataType = {
  selectResult: null,
  selectPageData: null,
  selectValue: null,
  clueFilter: null,
  clueNeedRefresh: null,
  clientFilter: null,
  taskDetailStatusToComplete: null,
  cleanHomeFilter: null,
  cleanClueFilter: null,
  cleanClientFilter: null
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
