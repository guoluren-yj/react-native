type ComponentType = API.Common.SchemaConfig['x-component'];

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
  50: 'Input',
  90: 'Input.Phone',
  91: 'Input.Mail'
};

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
  91: 'Input.Mail'
};

/** 详情展示配置 */
const LIST_ITEM_FIELD_TYPE_COMPONENT_MAP: any = {
  1: 'Input',
  2: 'Input',
  5: 'Input.TextArea',
  20: 'Checkbox.Tag.Single',
  45: 'DatePicker.Time',
  90: 'Input',
  91: 'Input'
};

/** 组件配置集合 */
const COMPONENT_SET = {
  filter: FILTER_CODE_COMPONENT_MAP,
  form: FORM_CODE_COMPONENT_MAP,
  listItem: LIST_ITEM_FIELD_TYPE_COMPONENT_MAP
};

/** 格式化组件props */
const formatComponentProps = (
  data: API.Common.SchemaConfig,
  item: API.Common.FieldsRespListRow,
  mode: keyof typeof COMPONENT_SET
) => {
  // 详情表单特殊处理
  if (mode === 'listItem' && data['x-component-props']) {
  }
  // 筛选表单特殊处理
  if (mode === 'filter' && data['x-component-props']) {
    if (item.emptyText) {
      data['x-component-props'].placeholder = item.emptyText;
    }
    if (item.fieldMax) {
      data['x-component-props'].maxLength = item.fieldMax;
    }
    if (item.metaCode) {
      data['x-component-props'].metaType = item.metaCode?.split(':')?.[0] || '';
      data['x-component-props'].metaValue = item.metaCode?.split(':')?.[1] || '';
    }
    // 筛选下拉单选需要跳转页面的特殊处理
    if ([20, 25].includes(item.fieldType) && data['x-component-props'].metaType === 'url') {
      data['x-component'] = item.fieldType === 20 ? 'Select.Single' : 'Select.Multi';
      data['x-component-props'].selectMode = 'jump';
      data['x-component-props'].selectConfig = {
        title: '选择',
        url: data['x-component-props'].metaValue,
        pageUrl: '/pages/common/select-personnel/index'
      };
    }
    if (item.fieldCode === 'follow_time') {
      data['x-component-props'].minDateQuick = 'Today';
    }
  }
  // 表单特殊处理
  if (mode === 'form' && data['x-component-props']) {
    if (item.fieldCode.includes('company_name')) {
      data['x-component'] = 'Input.Duplicate';
      data['x-component-props'].reqUrl = '';
      data['x-component-props'].reqParams = {};
    }
  }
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
        name: `${parentConfig.blockCode},${item.fieldCode}`,
        title: item.fieldName,
        'x-decorator': 'FormItem',
        'x-component': COMPONENT_SET[mode][item.fieldType],
        'x-component-props': {},
        'x-index': item.sort,
        enum: item.enum
      };
      formatComponentProps(formatSchema, item, mode);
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
