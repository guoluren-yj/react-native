type selectPageDataType = {
  url: string;
  method: 'GET' | 'POST';
  params: any;
  searchKey: string;
  [key: string]: any;
} | null;

const transferData: any = {
  selectResult: null,
  selectPageData: null as selectPageDataType
};

export const setData = (key: string, data: any) => {
  if (transferData.hasOwnProperty(key)) {
    transferData[key] = data;
  }
};

export const getData = (key: string) => {
  return transferData[key];
};

export const resetData = (key: string) => {
  transferData[key] = null;
};
