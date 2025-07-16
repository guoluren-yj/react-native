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
  }
}
