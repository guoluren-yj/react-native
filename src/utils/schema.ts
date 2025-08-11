import { formatToDate, formatToMinute } from '@/utils/date-util';
import i18next from '@/utils/i18n';
import { camelToSnake, getExtFromPathParam, getTextByDict, snakeToCamel } from '@/utils/tools';
import { validatorEmail, validatorMoney, validatorPhone, validatorStringMinMax } from '@/utils/validate';

type ComponentType = API.Common.SchemaConfig['x-component'];

/** schema区块映射接口区块 */
const SCHEMA_API_MAP: Recordable<string> = {
  1101000: 'leadsInfo',
  1102000: 'contactsInfo',
  1103000: 'followRecord',
  1104000: 'followTaskInfo',
  1201000: 'addCustomerCustomerVo',
  1202000: 'addCustomerAdditionalVo',
  1203000: 'addCustomerContactVo',
  1204000: 'bankCard',
  1205000: 'maskInvoice',
  1206000: 'invoice',
  1207000: 'contract',
  1208000: 'follow',
  1209000: 'addCustomerTaskVo'
};

/** 筛选 配置映射组件 */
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

/** 新建/编辑 配置映射组件 */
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

/** 详情 配置映射组件*/
const LIST_ITEM_FIELD_TYPE_COMPONENT_MAP: any = {
  1: 'Input',
  2: 'Input',
  5: 'Input.TextArea',
  20: 'Select.Single',
  25: 'Select.Multi',
  30: 'Input',
  35: 'Input',
  40: 'DatePicker',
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
  // <================ 公共 =================>
  if (item.metaCode && data['x-component-props']) {
    data['x-component-props'].metaType = item.metaCode?.split(':')?.[0] || '';
    data['x-component-props'].metaValue = item.metaCode?.split(':')?.[1] || '';
  }

  if (item.emptyText && data['x-component-props']) {
    data['x-component-props'].placeholder = item.emptyText;
  }

  if (item.fieldMax && data['x-component-props']) {
    data['x-component-props'].maxLength = item.fieldMax;
  }

  if ([20, 25].includes(item.fieldType) && data['x-component-props']?.metaType === 'url') {
    data['x-component-props'].selectMode = 'jump';
    data['x-component-props'].selectConfig = {
      title: i18next.t('common:schema.select.placeholder'),
      url: data['x-component-props'].metaValue,
      pageUrl: '/pages/common/select-personnel/index',
      name: data.name
    };
  }

  // <================ 详情 =================>
  if (mode === 'listItem' && data['x-component-props']) {
  }

  // <================ 筛选 =================>
  if (mode === 'filter' && data['x-component-props']) {
    if (item.fieldCode === 'follow_time') {
      data['x-component-props'].minDateQuick = 'Today';
    }
  }

  // <================ 新建/编辑 =================>
  if (mode === 'form' && data['x-component-props']) {
    if (item.fieldCode?.includes('company_name')) {
      data['x-component'] = 'Input.Duplicate';
      data['x-component-props'].reqUrl = '/tenantLeads/checkDuplicate';
      data['x-component-props'].reqField = 'companyName';
    }

    if ([20].includes(item.fieldType) && data['x-component-props'].metaType === 'star') {
      data['x-component'] = 'Select.Star';
    }
  }
};

/** 格式化表单校验 */
const formatValidator = (
  data: API.Common.SchemaConfig,
  item: API.Common.FieldsRespListRow,
  mode: keyof typeof COMPONENT_SET
) => {
  // <================ 公共 =================>
  // 必填
  if (item.isNotNull && data['x-decorator-props']) {
    data['x-validator']?.push({
      required: true,
      message: `${data['x-component']?.includes('Input') ? i18next.t('common:schema.input.placeholder') : i18next.t('common:schema.select.placeholder')}${item.fieldName}`
    });
  }

  // 手机号
  if ([90].includes(item.fieldType)) {
    data['x-validator']?.push({
      validator: validatorPhone()
    });
  }

  // 邮箱
  if ([91].includes(item.fieldType)) {
    data['x-validator']?.push({
      validator: validatorEmail()
    });
  }

  // 金额
  if ([35].includes(item.fieldType)) {
    data['x-validator']?.push({
      validator: validatorMoney()
    });
  }

  // <================ 新建/编辑 =================>
  if (mode === 'form' && data['x-validator']) {
    if (data['x-component'].includes('Input') && item.fieldMin && item.fieldMax) {
      const min = item.fieldMin;
      const max = item.fieldMax;
      data['x-validator']?.push({
        validator: validatorStringMinMax(min, max)
      });
    }
  }
};

/** 格式化组件 */
const formatComponent = (
  data: API.Common.SchemaConfig,
  item: API.Common.FieldsRespListRow,
  mode: keyof typeof COMPONENT_SET
) => {
  // <================ 筛选 =================>
  if (mode === 'filter' && data['x-component-props']) {
    if ([20, 25].includes(item.fieldType) && data['x-component-props'].metaType === 'url') {
      data['x-component'] = item.fieldType === 20 ? 'Select.Single' : 'Select.Multi';
    }

    if ([20].includes(item.fieldType) && data['x-component-props'].metaType === 'enum') {
      data['x-component'] = 'Checkbox.Tag.Multi';
    }
  }

  // <================ 详情 =================>
  if (mode === 'listItem' && data['x-component-props']) {
    if ([20, 25].includes(item.fieldType) && data['x-component-props'].metaType === 'enum') {
      data['x-component'] = item.fieldType === 20 ? 'Dict.Single' : 'Dict.Multi';
    }
  }
};

/** 字段配置转Schema配置 */
export const fieldToSchema = (
  config: API.Common.FieldsRespListRow[],
  parentConfig: API.Common.QueryTenantFieldsByBlockRow,
  mode: keyof typeof COMPONENT_SET,
  nameNoCode = false
) => {
  return (
    config?.map((item: any) => {
      const formatSchema: API.Common.SchemaConfig = {
        moduleCode: parentConfig.moduleCode,
        blockCode: parentConfig.blockCode,
        blockName: parentConfig.blockName,
        isSystem: item?.isSystem,
        name: nameNoCode ? item.fieldCode : `${parentConfig.blockCode},${item.fieldCode}`,
        title: item.fieldName || '',
        'x-decorator': 'FormItem',
        'x-decorator-props': {},
        'x-component': COMPONENT_SET[mode][item.fieldType],
        'x-component-props': {},
        'x-validator': [],
        'x-index': item.sort,
        enum: item.enum
      };

      formatComponentProps(formatSchema, item, mode);
      formatComponent(formatSchema, item, mode);
      formatValidator(formatSchema, item, mode);

      return formatSchema;
    }) ?? []
  );
};

/** 区块配置转Schema配置 */
export const blockToSchema = (
  config: API.Common.QueryTenantFieldsByBlockRow[],
  mode: keyof typeof COMPONENT_SET,
  nameNoCode = false
) => {
  return (
    config?.map((item) => {
      const formatSchema: API.Common.SchemaConfig = {
        name: item.blockCode,
        title: item.blockName,
        type: 'void',
        'x-decorator': 'FormItem',
        'x-component': 'FormGrid',
        properties: item.fieldsRespList ? fieldToSchema(item.fieldsRespList, item, mode, nameNoCode) : undefined,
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

/** 过滤空区块 */
export const filterEmptyBlock = (schema: API.Common.SchemaConfig[]) => {
  return schema?.filter((item) => item.properties?.length) ?? [];
};

/** 获取字段和Schema配置映射 */
export const getFieldSchemaMap = (schema: API.Common.SchemaConfig[]) => {
  const formatSchema: Recordable<API.Common.SchemaConfig> = {};
  flatSchema(schema)?.forEach((item) => {
    formatSchema[item.name] = item;
  });
  return formatSchema;
};

export type MergeSchema = {
  /** 需要合并的区块 */
  blockCode: number;
  /** 需要合并的区块名 */
  title?: string;
  /** 需要往头部新增的字段 */
  unshiftFeild?: API.Common.SchemaConfig[];
  /** 需要往尾部新增的字段 */
  pushFeild?: API.Common.SchemaConfig[];
  /** 需要合并的字段 */
  editFeild?: API.Common.SchemaConfig[];
  /** 需要被过滤的字段  */
  filterFeild?: string[];
};

/** 合并自定义配置到Schema配置 */
export const mergeSchema = (schema: API.Common.SchemaConfig[], merge: MergeSchema[]) => {
  const newSchema =
    schema?.map((item) => {
      // 需要处理的配置
      const target = merge?.find((mergeItem) => mergeItem.blockCode === item.name);
      if (target) {
        let newProperties = [...(item.properties ?? [])];
        if (target?.filterFeild?.length) {
          newProperties = newProperties?.filter((fieldItem) => {
            return !target.filterFeild?.includes(fieldItem.name as string);
          });
        }
        if (target?.editFeild?.length) {
          newProperties = newProperties.map((fieldItem) => {
            const needEditFeild = target?.editFeild?.find((editFeildItem) => editFeildItem.name === fieldItem.name);
            if (needEditFeild) {
              const mergeComponentProps = { ...fieldItem['x-component-props'], ...needEditFeild['x-component-props'] };
              const mergeDecoratorProps = { ...fieldItem['x-decorator-props'], ...needEditFeild['x-decorator-props'] };
              const mergeUiComponentProps = {
                ...fieldItem['ui-component-props'],
                ...needEditFeild['ui-component-props']
              };
              const mergeValidator = [...(fieldItem['x-validator'] ?? []), ...(needEditFeild['x-validator'] ?? [])];
              const mergeReactions = { ...fieldItem['x-reactions'], ...needEditFeild['x-reactions'] };
              return {
                ...fieldItem,
                ...needEditFeild,
                'x-component-props': mergeComponentProps,
                'x-decorator-props': mergeDecoratorProps,
                'x-validator': mergeValidator,
                'ui-component-props': mergeUiComponentProps,
                'x-reactions': mergeReactions
              };
            } else {
              return fieldItem;
            }
          });
        }
        if (target?.unshiftFeild?.length) {
          newProperties.unshift(...target?.unshiftFeild);
        }
        if (target?.pushFeild?.length) {
          newProperties.push(...target?.pushFeild);
        }
        return {
          ...item,
          title: target.title ?? item.title,
          properties: newProperties
        };
      } else {
        return item;
      }
    }) ?? [];

  return newSchema;
};

/** 格式化接口值为Schema格式化值（单个处理逻辑） */
const getSchemaValueByApiValue = (
  configMap: any,
  fullDict: any,
  fieldValue: any,
  newFieldName: any,
  values: any,
  blockCodeItem: any,
  isTimeZone?: boolean
) => {
  let newFieldValue = fieldValue;

  // 选择组件
  if (configMap[newFieldName]?.['x-component']?.includes('Select')) {
    // 枚举选择
    if (configMap[newFieldName]?.['x-component-props']?.metaType === 'enum') {
      const val = getTextByDict(fullDict[configMap[newFieldName]?.['x-component-props']?.metaValue], `${fieldValue}`);
      newFieldValue = val
        ? [
            {
              dataKey: `${fieldValue}`,
              dataValue: val
            }
          ]
        : [];

      // 处理多选字段
      if (configMap[newFieldName]?.['x-component'] === 'Select.Multi') {
        newFieldValue = `${fieldValue}`
          ?.split(',')
          ?.map((subKey) => {
            const valMulti = getTextByDict(fullDict[configMap[newFieldName]?.['x-component-props']?.metaValue], subKey);
            return valMulti
              ? {
                  dataKey: subKey,
                  dataValue: valMulti
                }
              : null;
          })
          ?.filter((v: any) => v);
      }
    } else if (configMap[newFieldName]?.['x-component-props']?.metaType === 'star') {
      // 等级 星星
      newFieldValue = fieldValue;
    } else {
      // 其他选择

      const labelKey = configMap[newFieldName]?.['x-component-props']?.labelKey ?? 'personName';
      const valueKey = configMap[newFieldName]?.['x-component-props']?.valueKey ?? 'personId';

      // 多选
      if (configMap[newFieldName]?.['x-component'] === 'Select.Multi') {
        // 其他多选
        newFieldValue =
          fieldValue?.map((item: any) => {
            return {
              dataValue: item?.[labelKey] ?? '',
              dataKey: item?.[valueKey] ?? ''
            };
          }) ?? [];
      }

      // 单选
      if (configMap[newFieldName]?.['x-component'] === 'Select.Single') {
        newFieldValue = fieldValue
          ? [
              {
                dataValue: values?.[blockCodeItem]?.[labelKey] ?? '',
                dataKey: values?.[blockCodeItem]?.[valueKey] ?? ''
              }
            ]
          : [];
      }
    }
  }

  // 日期组件
  if (configMap[newFieldName]?.['x-component']?.includes('DatePicker') && isTimeZone) {
    if (configMap[newFieldName]?.['x-component'] === 'DatePicker') {
      newFieldValue = formatToDate(fieldValue);
    }
    if (configMap[newFieldName]?.['x-component'] === 'DatePicker.Time') {
      newFieldValue = formatToMinute(fieldValue);
    }
  }

  return typeof newFieldValue === 'number' ? `${newFieldValue}` : newFieldValue;
};

/** 格式化接口值为Schema格式化值 */
export const formatValueToSchema = (
  schema: API.Common.SchemaConfig[],
  values: any,
  fullDict: any,
  isTimeZone?: boolean
) => {
  const configMap = getFieldSchemaMap(schema);
  let newValue: any = {};
  Object.keys(values)?.forEach((blockCodeItem) => {
    Object.keys(values[blockCodeItem])?.forEach((fieldNameItem) => {
      // 处理extJson字段
      if (fieldNameItem === 'extJson') {
        const formatExtJson = JSON.parse(values[blockCodeItem][fieldNameItem]);
        formatExtJson?.forEach((extJsonItem: { fieldCode: string; fieldValue: any }) => {
          const newFieldName = `${blockCodeItem},${extJsonItem.fieldCode}`;
          newValue[newFieldName] = getSchemaValueByApiValue(
            configMap,
            fullDict,
            extJsonItem.fieldValue,
            newFieldName,
            values,
            blockCodeItem,
            isTimeZone
          );
        });
        return;
      }

      // 处理基本字段
      const snakeFieldName = camelToSnake(fieldNameItem);
      const newFieldName = `${blockCodeItem},${snakeFieldName}`;
      let fieldValue: any = values[blockCodeItem][fieldNameItem];
      newValue[newFieldName] = getSchemaValueByApiValue(
        configMap,
        fullDict,
        fieldValue,
        newFieldName,
        values,
        blockCodeItem,
        isTimeZone
      );
    });
  });
  return newValue;
};

/**
 * 格式化Schema值为接口入参值
 * @param schema 树结构的配置
 * @param values 表单值
 * @param fixedField 页面写死的固定配置(需要在自定义字段中过滤)
 */
export const formatSchemaToValue = (schema: API.Common.SchemaConfig[], values: any, fixedField: string[] = []) => {
  const configMap = getFieldSchemaMap(schema);
  const newValue: any = {};
  schema.forEach((item) => {
    const newFieldValue: any = {};
    const extJson: any = [];
    item.properties?.forEach((fieldSchema) => {
      const apiFieldName = (fieldSchema.name as string).replace(`${item.name},`, '');
      const camelFieldName = fixedField?.includes(fieldSchema.name as string)
        ? apiFieldName
        : snakeToCamel(apiFieldName);

      let formatValue: any = values[fieldSchema.name];

      // 处理 值数据转化

      // 枚举选择value处理
      if (configMap[fieldSchema.name]?.['x-component-props']?.metaType === 'enum') {
        formatValue = values[fieldSchema.name]
          ?.map((valueItem: any) => {
            return valueItem.dataKey ?? '';
          })
          ?.join(',');
      }

      // url选择value处理
      if (configMap[fieldSchema.name]?.['x-component-props']?.metaType === 'url') {
        const labelKey = configMap[fieldSchema.name]?.['x-component-props']?.labelKey ?? 'personName';
        const valueKey = configMap[fieldSchema.name]?.['x-component-props']?.valueKey ?? 'personId';
        const formatSelect =
          values[fieldSchema.name]?.map((valueItem: any) => {
            return {
              [labelKey]: valueItem.dataValue ?? '',
              [valueKey]: valueItem.dataKey ?? ''
            };
          }) ?? [];

        formatValue = configMap[fieldSchema.name]?.['x-component']?.includes('Single') ? formatSelect[0] : formatSelect;
      }

      // 上传文件value处理
      if (configMap[fieldSchema.name]?.['x-component']?.includes('Upload')) {
        const fileUrlKey = configMap[fieldSchema.name]?.['x-component-props']?.fileUrlKey ?? 'fileUrl';
        const fileTypeKey = configMap[fieldSchema.name]?.['x-component-props']?.fileTypeKey ?? 'fileTypeDesc';
        const fileNameKey = configMap[fieldSchema.name]?.['x-component-props']?.fileNameKey ?? 'fileName';
        formatValue = values[fieldSchema.name]?.map((fileItem: any) => {
          return {
            [fileNameKey]: (fileItem.name || fileItem.fileName) ?? '',
            [fileUrlKey]: (fileItem.url || fileItem.fileUrl) ?? '',
            [fileTypeKey]: getExtFromPathParam(fileItem.url || fileItem.fileUrl) ?? ''
          };
        });
      }

      // 开关value处理
      if (configMap[fieldSchema.name]?.['x-component'] === 'Switch') {
        formatValue = values[fieldSchema.name] === true ? 1 : 0;
      }

      // 处理 基础字段 和 自定义字段 分开存放
      if (fieldSchema.isSystem || fixedField?.includes(fieldSchema.name as string)) {
        newFieldValue[camelFieldName] = formatValue ?? null;
      } else {
        if (!fixedField?.includes(fieldSchema.name as string) && formatValue) {
          extJson.push({
            fieldCode: apiFieldName,
            fieldValue: Array.isArray(formatValue) ? formatValue.map((val: any) => val.dataKey) : formatValue
          });
        }
      }
    });

    newFieldValue.extJson = JSON.stringify(extJson);
    newValue[getApiFieldByBlockCode(item.name)] = newFieldValue;
  });

  return newValue;
};

/** 通过区块code获取接口字段 */
export const getApiFieldByBlockCode = (blockCode: number | string) => {
  if (!blockCode) {
    return '';
  }
  return SCHEMA_API_MAP[blockCode];
};

/** 把extJson转换为 key：value */
export const extJsonToObject = (extJson: string) => {
  if (!extJson) {
    return {};
  }
  const obj: any = {};
  if (Array.isArray(JSON.parse(extJson))) {
    JSON.parse(extJson)?.forEach((item: any) => {
      obj[item.fieldCode] = item.fieldValue;
    });
  }
  return obj;
};
