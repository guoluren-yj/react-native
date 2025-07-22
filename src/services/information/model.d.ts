declare namespace API {
  namespace Information {
    type ListReq = Partial<{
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

    type ListRes = API.ListResult<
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
  }
}
