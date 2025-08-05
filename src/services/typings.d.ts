declare namespace API {
  /** 通用分页入参 */
  type ListParams<T = any> = {
    pageSize?: number;
    pageIndex?: number;
    totalCount?: number;
    totalPages?: number;
  } & {
    [P in keyof T]?: T[P];
  };

  /** 通用分页结果 */
  type ListResult<T = any> = {
    extra: any;
    /** 当前页 */
    pageIndex: number;
    /** 每页条数 */
    pageSize: number;
    /** 总条数 */
    totalCount: number;
    /** 总页数 */
    totalPages: number;
    /** 列表数据 */
    records: T[];
  };

  /**
   * 通用接口返回
   * @export
   * @interface ApiResponse
   * @template T
   */
  type ApiResponse<T = any> = {
    result: number;
    errorCode?: string;
    detail: string;
    data: T;
  };
}
