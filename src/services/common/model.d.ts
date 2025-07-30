declare namespace API {
  namespace Common {
    /** 序列化字典 */
    type DictItemSerialization = {
      label: string;
      value: string;
    };

    /** 序列化树字典 */
    type DictTreeSerialization = {
      label: string;
      value: string;
      children?: DictTreeSerialization[];
    };

    /** 接口字典 */
    type DictItem = {
      dataKey: string;
      dataValue: string;
    };

    /** 接口树字典 */
    type DictTreeItem = {
      dataKey: string;
      dataValue: string;
      level: number;
      parentDataKey: string;
      items?: DictTreeItem[];
    };

    /** 接口字典出参 */
    type DictRes = Recordable<DictItem[]>;

    /** 接口树字典入参 */
    type DictTreeReq = {
      params: { dataTypeCode: string; level: number }[];
    };

    /** 接口树字典出参 */
    type DictTreeRes = DictTreeItem[];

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

    /** 区块/字段配置项 */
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

    /** 区块/字段配置入参 */
    type QueryTenantFieldsByBlockReq = Partial<{
      moduleCode: number;
      blockCode: number | string;
      blockName: string;
      isSystemBlock: number;
      isEnableBlock: number;
      isSearch: number;
      isEditor: number;
      isGrid: number;
      isDetail: number;
      isNotNull: number;
      isEnable: number;
      invertBlockCode: string;
      tenantId: string;
    }>;

    /** 区块/字段配置出参 */
    type QueryTenantFieldsByBlockRes = {
      records: QueryTenantFieldsByBlockRow[];
    };

    /** 表单配置 */
    type SchemaConfig = {
      /** 区块/字段 code */
      name: string | number;
      /** 区块/字段 数据类型 'Array<string | number>' */
      type?: string;
      /** 区块/字段 名 */
      title?: string;
      /** 表单item */
      'x-decorator': 'FormItem';
      /** 表单item props */
      'x-decorator-props'?: Recordable;
      /** 表单组件名 */
      'x-component':
        | 'FormGrid'
        | 'Input'
        | 'Input.TextArea'
        | 'Checkbox.Tag.Single'
        | 'Checkbox.Tag.Multi'
        | 'Select.Single'
        | 'Select.Multi'
        | 'Input.Integer'
        | 'Input.Decimals'
        | 'DatePicker'
        | 'DatePicker.Time'
        | 'Upload'
        | 'Input.Phone'
        | 'Input.Mail'
        | 'Select.People'
        | 'DatePicker.RangePicker'
        | 'Input.Duplicate'
        | 'Switch'
        | 'Picker.Area'
        | 'Select.Star'
        | 'Dict.Single'
        | 'Dict.Multi';
      /** 表单组件props */
      'x-component-props'?: Recordable;
      /** 表单组件内部ui库组件props */
      'ui-component-props'?: Recordable;
      /** 校验 */
      'x-validator'?: Recordable[];
      /** 排序 */
      'x-index'?: number;
      /** 联动 */
      'x-reactions'?: Recordable;
      /** 固定枚举 */
      enum?: DictItem[];
      /** 子表单配置 */
      properties?: SchemaConfig[];
      /** 区块code */
      blockCode?: number;
      /** 区块name */
      blockName?: string;
      /** 模块code */
      moduleCode?: number;
      /** 是否系统字段(基础字段) */
      isSystem?: number;
    };

    type FileType = {
      fileName: string;
      fileUrl: string;
      fileType?: string;
    } & Recordable;

    type PermissionListType = {
      /** 主键id */
      id: number;
      /** 权限编码 */
      code: string;
      /** 权限名称 */
      name: string;
    };
  }
}
