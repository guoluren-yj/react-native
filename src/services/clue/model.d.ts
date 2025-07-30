declare namespace API {
  namespace Clue {
    type TenantLeadsListRow = Partial<{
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
    }>;

    type TenantLeadsListReq = API.ListParams<
      Partial<{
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
      }>
    >;

    type TenantLeadsListRes = API.ListResult<TenantLeadsListRow>;

    type SaveOrUpdateReq = Partial<{
      leadsInfo: Partial<{
        id: string;
        companyName: string;
        source: number;
        status: number;
        extJson: string;
      }>;
      contactsInfo: Partial<{
        name: string;
        roleType: string;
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

    type QueryDetailRow = Partial<{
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
      isTransform: number;
      bizId: number;
      tenantCustomerId: number;
      contactsInfo: any;
      leadsInfo: any;
      fromTenantId: string;
    }>;

    type QueryDetailReq = Partial<{
      id: string;
    }>;

    type QueryDetailRes = {
      extra: QueryDetailRow;
    };

    type QueryFollowUpRecordRow = Partial<{
      id: number;
      followType: number;
      followTime: string;
      followContent: string;
      name: string;
      phone: string;
      extJson: string;
    }>;

    type QueryFollowUpRecordReq = API.ListParams<
      Partial<{
        bizId: string;
        bizType: number;
      }>
    >;

    type QueryFollowUpRecordRes = API.ListResult<QueryFollowUpRecordRow>;

    type AddFollowUpRecordReq = Partial<{
      bizId: number;
      followType: number;
      followTime: string;
      followContent: string;
      companyName: string;
      status: number;
      name: string;
      phone: string;
      taskContent: string;
      taskFollowTime: string;
      followUpId: number;
      followUpName: string;
      notifyPersons: {
        notifyPersonId: number;
        notifyPersonName: string;
      }[];
      isCreateLastFollow: number;
    }>;

    type AddTaskReq = Partial<{
      bizId: number;
      followTaskInfo: {
        followContent: string;
        followTime: string;
        followUpId: number;
        followUpName: string;
        isCreateLastFollow: number;
        notifyPersons: { notifyPersonId: number; notifyPersonName: string }[];
        extJson: string;
      };
    }>;

    type QueryTaskRecordReq = API.ListParams<
      Partial<{
        bizId: string;
        bizType: number;
      }>
    >;

    type QueryTaskRecordRow = Partial<{
      companyName: string;
      id: number;
      taskContent: string;
      bizType: number;
      taskStatus: number;
      followTime: string;
      principalId: number;
      principalName: string;
      createId: number;
      createName: string;
      createTime: string;
      extJson: string;
    }>;

    type QueryTaskRecordRes = API.ListResult<QueryTaskRecordRow>;

    type UpdateStatusReq = Partial<{
      bizId: number;
      status: number;
    }>;

    type ReceiveReq = Partial<{
      id: number;
    }>;

    type ReleaseReq = Partial<{
      id: number;
    }>;

    type DelReq = Partial<{
      id: number;
    }>;

    type TransferReq = Partial<{
      leadsId: number;
      notifyPersonId: number;
      notifyPersonName: number;
    }>;

    type PlatformShareInfoReq = {
      customerId?: string;
      leadsId: string;
    };
  }
}
