declare namespace API {
  namespace Common {
    /** 通用字典每项 */
    type DictItemSerialization = {
      label: string;
      value: string;
    };
    /** 通用字典每项 */
    type DictItem = {
      dataKey: string;
      dataValue: string;
    };
    /** 通用字典出参 */
    type DictRes = Recordable<DictItem[]>;

    /** 树字典每项 */
    type DictTreeItem = {
      dataKey: string;
      dataValue: string;
      level: number;
      parentDataKey: string;
      items?: DictTreeItem[];
    };
    /** 树字典入参 */
    type DictTreeReq = {
      params: { dataTypeCode: string; level: number }[];
    };
    /** 树字典出参 */
    type DictTreeRes = DictTreeItem[];

    /** 表单配置 */
    type SchemaConfig = {
      /** 字段名 */
      name: string;
      /** 数据类型 'Array<string | number>' */
      type?: string;
      /** 字段标题 */
      title?: string;
      /** 表单item */
      'x-decorator': 'FormItem';
      /** 表单item props */
      'x-decorator-props'?: Recordable;
      /** 表单组件名 */
      'x-component': 'FormGrid' | 'Input' | 'Checkbox.Tag' | 'Select' | 'DatePicker.RangePicker';
      /** 表单组件props */
      'x-component-props'?: {
        maxLength?: number;
        placeholder?: string;
      } & Recordable;
      /** 校验 */
      'x-validator'?: Recordable[];
      /** 排序 */
      'x-index'?: number;
      /** 固定枚举 */
      enum?: DictItem[];
      /** 子表单配置 */
      properties?: SchemaConfig[];
      /** 区块code */
      parentBlockCode?: number;
    };
  }
}
