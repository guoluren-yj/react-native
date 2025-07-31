import Taro from '@tarojs/taro';

import { messageCategory } from '@/services/information';

export const getHomeFilterReq = (homeFilter: any) => {
  let params = {};
  const {
    groupCodes: filGroupCodes,
    searchUserIds: filSearchUserIds,
    taskStatus: filTaskStatus,
    userType: filUserType
  } = homeFilter;
  let taskStatus;
  let ids;
  if (filTaskStatus.length >= 1) {
    taskStatus =
      filTaskStatus.length === 1
        ? filTaskStatus.includes('')
          ? undefined
          : `${filTaskStatus[0]}`
        : filTaskStatus.join(',');
  }
  let userType;
  if (filSearchUserIds.length > 0) {
    userType = 3;
    ids = filSearchUserIds
      .map((item: any) => {
        return item.userId;
      })
      .join(',');
  }
  if (filGroupCodes.length > 0) {
    userType = 4;
    ids = filGroupCodes
      .map((item: any) => {
        return item.dataKey;
      })
      .join(',');
  }
  if (filUserType.length > 0) {
    if (filUserType.includes('')) {
      userType = undefined;
    } else {
      userType = filUserType[0];
    }
  }

  params = {
    taskStatus,
    userType,
    ids
  };
  return params;
};

export const getMessageCategory = async (init = false) => {
  try {
    const res = await messageCategory();
    let total = 0;
    res.data.records.forEach((item: any) => {
      total += item.unReadCount;
    });

    if (total > 0) {
      Taro.setTabBarBadge({
        index: 3,
        text: total > 99 ? '99+' : total.toString()
      });
    }
    if (total === 0) {
      Taro.removeTabBarBadge({
        index: 3
      });
    }
  } catch (error) {}
};
