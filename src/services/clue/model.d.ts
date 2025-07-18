declare namespace API {
  namespace Clue {
    type FieldsRespListRow = {
      id: number;
      moduleCode: number;
      blockCode: number;
      fieldName: string;
      fieldCode: string;
      fieldType: number;
      sort: number;
      emptyText: string;
      remark: string;
      fieldMin: number;
      fieldMax: number;
      defaultValue: string;
      ruleCode: string;
      metaCode: string;
      isSearch: number;
      isEditor: number;
      isGrid: number;
      isDetail: number;
      isNotNull: number;
      isEnable: number;
      enum?: DictItem[];
    };
    type QueryTenantFieldsByBlockRow = {
      id: number;
      moduleCode: number;
      blockCode: number;
      blockName: string;
      sort: number;
      isSystem: number;
      isEnable: number;
      fieldsRespList: FieldsRespListRow[];
    };
    type QueryTenantFieldsByBlockReq = Partial<{
      moduleCode: number;
      blockCode: number;
      blockName: string;
      isSystemBlock: number;
      isEnableBlock: number;
      isSearch: number;
      isEditor: number;
      isGrid: number;
      isDetail: number;
      isNotNull: number;
      isEnable: number;
    }>;
    type QueryTenantFieldsByBlockRes = {
      records: QueryTenantFieldsByBlockRow[];
    };
  }
}
