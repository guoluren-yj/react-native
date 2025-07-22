import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export interface DictState {
  areaDict: Recordable<API.Common.DictItem[]>;
}

const transformData = (originalData: any) => {
  return originalData.map((item: any) => {
    const transformedItem: any = {
      value: item.dataKey,
      label: item.dataValue
    };

    if (item.items && item.items.length > 0) {
      transformedItem.children = transformData(item.items);
    }

    return transformedItem;
  });
};

export const UserSlice = createSlice({
  name: 'area',
  initialState: {
    areaDict: {}
  } as DictState,
  reducers: {
    setAreaDict: (state, action: PayloadAction<any>) => {
      state.areaDict = transformData(action.payload);
    }
  }
});

export const { setAreaDict } = UserSlice.actions;

export default UserSlice.reducer;
