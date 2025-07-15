const transferData: any = {
  selectResult: null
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
