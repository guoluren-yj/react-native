import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { formatTreeField } from '@/utils/tools';

import { queryAreaDictionary, queryExtraMetaMapList } from '@/services/common';

type DictState = {
  fullDict: Recordable<API.Common.DictItem[]>;
  areaDict: API.Common.DictTreeSerialization[];
};

export const dictSlice = createSlice({
  name: 'dict',
  initialState: {
    fullDict: {},
    areaDict: {}
  } as DictState,
  reducers: {
    setFullDict: (state, action: PayloadAction<any>) => {
      state.fullDict = action.payload || {};
    },
    setAreaDict: (state, action: PayloadAction<any>) => {
      state.areaDict = formatTreeField(action.payload) || {};
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getDictionary.fulfilled, (state, action) => {
      state.fullDict = action.payload || {};
    });
    builder.addCase(getAreaDictionary.fulfilled, (state, action) => {
      state.areaDict = action.payload || {};
    });
  }
});

/** 获取全局字典 */
export const getDictionary = createAsyncThunk<DictState['fullDict']>('dict/getDictionary', async () => {
  console.log(111222);
  const res = await queryExtraMetaMapList();
  return res?.data ?? {};
});

/** 获取地区字典 */
export const getAreaDictionary = createAsyncThunk<DictState['areaDict'], any>(
  'dict/getAreaDictionary',
  async (data) => {
    const res = await queryAreaDictionary(data);
    return formatTreeField(res?.data ?? []);
  }
);

export const { setFullDict, setAreaDict } = dictSlice.actions;

export default dictSlice.reducer;
