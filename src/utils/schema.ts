/** 表单配置映射组件 */
const FORM_FIELD_TYPE_COMPONENT_MAP: any = {
  1: 'Input',
  5: 'Input.TextArea',
  10: 'Select',
  15: 'Select',
  20: 'Select.Single',
  25: 'Select.Multi',
  30: 'Input.Integer',
  35: 'Input.Decimals',
  40: 'DatePicker',
  45: 'DatePicker.Time',
  50: 'Upload',
  90: 'Input.Phone',
  91: 'Input.Mail',
  99: 'Select.People',
  101: 'DatePicker.RangePicker'
};

/** 筛选配置映射组件 */
const FILTER_FIELD_TYPE_COMPONENT_MAP: any = {
  1: 'Input',
  5: 'Input.TextArea',
  10: 'Checkbox.Tag',
  15: 'Checkbox.Tag',
  20: 'Select.Single',
  25: 'Select.Multi',
  30: 'Input.Integer',
  35: 'Input.Decimals',
  40: 'DatePicker',
  45: 'DatePicker.Time',
  50: 'Upload',
  90: 'Input.Phone',
  91: 'Input.Mail',
  99: 'Select.People',
  101: 'DatePicker.RangePicker'
};

const COMPONENT_MAP = {
  filter: FILTER_FIELD_TYPE_COMPONENT_MAP,
  form: FORM_FIELD_TYPE_COMPONENT_MAP
};

/** 字段配置转Schema配置 */
export const fieldToSchema = (
  config: API.Clue.FieldsRespListRow[],
  parentConfig: API.Clue.QueryTenantFieldsByBlockRow,
  mode: keyof typeof COMPONENT_MAP
) => {
  return (
    config?.map((item) => {
      const formatSchema: API.Common.SchemaConfig = {
        parentBlockCode: parentConfig.blockCode,
        name: item.fieldCode,
        title: item.fieldName,
        'x-decorator': 'FormItem',
        'x-component': COMPONENT_MAP[mode][item.fieldType + ''],
        'x-index': item.sort,
        enum: item.enum
      };
      return formatSchema;
    }) ?? []
  );
};

/** 区块配置转Schema配置 */
export const blockToSchema = (config: API.Clue.QueryTenantFieldsByBlockRow[], mode: keyof typeof COMPONENT_MAP) => {
  return (
    config?.map((item) => {
      return {
        name: item.blockCode,
        title: item.blockName,
        type: 'void',
        'x-decorator': 'FormItem',
        'x-component': 'FormGrid',
        properties: item.fieldsRespList ? fieldToSchema(item.fieldsRespList, item, mode) : null
      };
    }) ?? []
  );
};
