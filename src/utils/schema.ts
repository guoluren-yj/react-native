type ComponentType = API.Common.SchemaConfig['x-component'];

/** 表单配置映射组件 */
const FORM_CODE_COMPONENT_MAP: Recordable<ComponentType> = {
  1: 'Input',
  5: 'Input.TextArea',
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
const FILTER_CODE_COMPONENT_MAP: Recordable<ComponentType> = {
  1: 'Input',
  5: 'Input.TextArea',
  20: 'Checkbox.Tag.Single',
  25: 'Checkbox.Tag.Multi',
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

/** 详情展示配置 */
const LIST_ITEM_FIELD_TYPE_COMPONENT_MAP: any = {
  1: 'Text',
  5: 'StarRating'
};

/** 组件配置集合 */
const COMPONENT_SET = {
  filter: FILTER_CODE_COMPONENT_MAP,
  form: FORM_CODE_COMPONENT_MAP,
  listItem: LIST_ITEM_FIELD_TYPE_COMPONENT_MAP
};

/** 字段配置转Schema配置 */
export const fieldToSchema = (
  config: API.Common.FieldsRespListRow[],
  parentConfig: API.Common.QueryTenantFieldsByBlockRow,
  mode: keyof typeof COMPONENT_SET
) => {
  return (
    config?.map((item) => {
      const formatSchema: API.Common.SchemaConfig = {
        moduleCode: parentConfig.moduleCode,
        blockCode: parentConfig.blockCode,
        blockName: parentConfig.blockName,
        name: item.fieldCode,
        title: item.fieldName,
        'x-decorator': 'FormItem',
        'x-component': COMPONENT_SET[mode][item.fieldType],
        'x-component-props': {
          metaCode: item.metaCode
        },
        'x-index': item.sort,
        enum: item.enum
      };
      if ([20, 25].includes(item.fieldType)) {
        const metaType = item.metaCode?.split(':')?.[0];
        if (metaType === 'url' && formatSchema['x-component-props']) {
          const url = item.metaCode?.split(':')?.[1] || '';
          formatSchema['x-component'] = item.fieldType === 20 ? 'Select.Single' : 'Select.Multi';
          formatSchema['x-component-props'].selectMode = 'jump';
          formatSchema['x-component-props'].selectConfig = {
            title: '选择',
            url,
            pageUrl: '/pages/common/select-personnel/index'
          };
        }
      }
      return formatSchema;
    }) ?? []
  );
};

/** 区块配置转Schema配置 */
export const blockToSchema = (config: API.Common.QueryTenantFieldsByBlockRow[], mode: keyof typeof COMPONENT_SET) => {
  return (
    config?.map((item) => {
      const formatSchema: API.Common.SchemaConfig = {
        name: item.blockCode,
        title: item.blockName,
        type: 'void',
        'x-decorator': 'FormItem',
        'x-component': 'FormGrid',
        properties: item.fieldsRespList ? fieldToSchema(item.fieldsRespList, item, mode) : undefined,
        moduleCode: item.moduleCode
      };
      return formatSchema;
    }) ?? []
  );
};

/** 获取拍平Schema配置 */
export const flatSchema = (schema: API.Common.SchemaConfig[]) => {
  const formatSchema: API.Common.SchemaConfig[] = [];
  schema?.forEach((item) => {
    if (item.properties) {
      formatSchema.push(...item.properties);
    }
  });
  return formatSchema;
};
