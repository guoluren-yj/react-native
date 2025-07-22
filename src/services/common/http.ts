import { store } from '@/store';

import { setAreaDict } from '@/store/reducer/area';
import { setFullDict } from '@/store/reducer/dict';

import { queryAreaDictionary, queryExtraMetaMapList } from '@/services/common';

/** 初始化全局字典 */
export const initDictionary = async () => {
  try {
    const res = await queryExtraMetaMapList();
    store.dispatch(setFullDict(res?.data || {}));
  } catch (error) {
    console.log(error);
  }
};

/** 初始化地区字典 */
export const initAreaDictionary = async () => {
  try {
    const res = await queryAreaDictionary({
      dataTypeCode: 'common.district',
      level: 3
    });
    store.dispatch(setAreaDict(res?.data || {}));
  } catch (error) {
    console.log(error);
  }
};
