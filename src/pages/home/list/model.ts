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
