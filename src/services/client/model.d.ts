declare namespace API {
  namespace Client {
    type TenantLeadsListReq = Partial<{
      searchKey?: string;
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

    type QueryDetailRow = Partial<{
      id: number;
      companyName: string;
      mnemonicName: string;
      companyType: string;
      stage: string;
      starRating: string;
      source: string;
      status: number;
      identityNames: string;
      principalIdValue: string;
      collaboratePersons: string;
      releaseDate: string;
    }>;

    type QueryDetailReq = Partial<{
      bizId?: string | number;
      bizType: string;
      id: string | number;
      pageIndex?: number;
      pageSize?: number;
      followType?: string;
      contactsName?: string;
    }>;

    type QueryDetailRes = {
      extra: QueryDetailRow;
    };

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
      leadsId?: string;
      tenantCustomerId?: string;
      addCustomerCustomerVo: Partial<{
        companyName: string;
        mnemonicName: string;
        companyType: string;
        stage: string;
        starRating: string;
        source: string;
        sysIdentityConfigIds: string;
        principalUserId: string;
        principalUserName: string;
        extJson: string;
      }>;

      addCustomerAdditionalVo: Partial<{
        provinceId: number;
        provinceName: string;
        cityId: number;
        cityName: string;
        areaId: number;
        areaName: string;
        detailedAddress: string;
        remark: string;
        relatedCustomerId: string;
        extJson: string;
      }>;
      addCustomerContactVo: Partial<{
        name?: string;
        phone: string;
        email: string;
        roleType: string;
        email: string;
        extJson: string;
      }> | null;
      addCustomerTaskVo: Partial<{
        tenantCustomerId?: number;
        taskContent: string;
        followTime: string;
        taskFollowUserId: string;
        taskFollowUserName: string;
        notifyUserList: {
          userId: number;
          userName: string;
        }[];
        extJson: string;
      }> | null;
    }>;

    type addTenantCustomerFollowReq = Partial<{
      followTime: string;
      followContent: string;
      contactsId: string;
      followType: string;
      contactsName: string;
      customerStarRating: string;
      customerStage: string;
      extJson: string;

      addCustomerTaskVo: Partial<{
        tenantCustomerId?: number;
        taskContent: string;
        followTime: string;
        taskFollowUserId: string;
        taskFollowUserName: string;
        notifyUserList: {
          userId: number;
          userName: string;
        }[];
        extJson: string;
      }> | null;
    }>;

    type addTenantCustomerTaskReq = Partial<{
      tenantCustomerId: string;
      taskContent: string;
      followTime: string;
      taskFollowUserId: string;
      taskFollowUserName: string;
      notifyUserList: {
        userId: number;
        userName: string;
      }[];
    }>;

    type SaveOrUpdateRes = any;

    type GetTenantCustomerInvoiceDetailReq = {
      id: string;
    };

    type GetTenantCustomerInvoiceDetailRes = Partial<{
      id: number;
      tenantCustomerId: number;
      invoiceDate: string;
      amount: number;
      billType: number;
      billContent: string;
      invoiceCode: string;
      handledById: number;
      handledByName: string;
      extJson: string;
      attachmentList: {
        id: number;
        fileName: string;
        fileUrl: string;
        fileType: number;
      }[];
    }>;

    type SaveOrUpdateTenantCustomerInvoiceReq = Partial<{
      id: number;
      tenantCustomerId: number;
      invoiceDate: string;
      amount: number;
      billType: number;
      handledById: number;
      handledByName: string;
      extJson: string;
      attachmentVOList: { fileName: string; fileUrl: string; fileType: number }[];
    }>;

    type SaveOrUpdateTenantCustomerInvoiceRes = any;

    type QueryCustomerContractDetailReq = {
      id: string;
    };

    type QueryCustomerContractDetailRes = Partial<{
      id: number;
      contractingPartyId: number;
      contractingPartyIdValue: string;
      contractCode: string;
      startDate: string;
      endDate: string;
      signDate: string;
      contractStatus: number;
      attachments: {
        id: number;
        fileName: string;
        fileUrl: string;
        fileType: number;
      }[];
      productIds: any[];
      extJson: string;
      createTime: string;
    }>;

    type AddCustomerContractReq = Partial<{
      id: string;
      contractingPartyId: number;
      contractingPartyIdValue: string;
      contractCode: string;
      startDate: string;
      endDate: string;
      signDate: string;
      attachments: {
        fileName: string;
        fileUrl: string;
        fileType: number;
      }[];
      productIds: any[];
      extJson: string;
    }>;
  }
}
