declare namespace API {
  namespace Clue {
    type TenantLeadsListReq = Partial<{
      pageIndex: number;
      pageSize: number;
      companyName: string;
      classify: string;
      source: string;
      status: string;
      searchUserIds: string;
      groupCodes: string;
      lastFollowTimeStart: string;
      lastFollowTimeEnd: string;
      tenantId: number;
      leadsIds: string;
      extJson: string;
    }>;

    type TenantLeadsListRes = API.ListResult<
      Partial<{
        id: number;
        companyName: string;
        source: number;
        status: number;
        name: string;
        phone: string;
        followUpId: number;
        followUpName: string;
        roleType: number;
        email: string;
        lastFollowTime: string;
        nextFollowTime: string;
        createId: number;
        createName: string;
        updateTime: string;
        isTransformCustomer: number;
      }>
    >;

    type SaveOrUpdateReq = Partial<{
      leadsInfo: Partial<{
        id: number;
        companyName: string;
        source: number;
        status: number;
        extJson: string;
      }>;
      contactsInfo: Partial<{
        name: string;
        roleType: number;
        phone: string;
        email: string;
        extJson: string;
      }>;
      followTaskInfo: Partial<{
        followContent: string;
        followTime: string;
        followUpId: number;
        followUpName: string;
        isCreateLastFollow: number;
        notifyPersons: {
          notifyPersonId: number;
          notifyPersonName: string;
        }[];
        extJson: string;
      }>;
    }>;

    type SaveOrUpdateRes = any;
  }
}
