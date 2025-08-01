import React, { useEffect, useRef, useState } from 'react';

type PaginationParams = {
  total?: number;
  totalPages?: number;
  defaultCurrent?: number;
  disabled?: boolean;
  current?: number;
  defaultPageSize?: number;
  pageSize?: number;
  onChange?: (page: number, pageSize?: number) => void;
  hideOnSinglePage?: boolean;
  showSizeChanger?: boolean;
  pageSizeOptions?: string[];
  onShowSizeChange?: (current: number, size: number) => void;
  showQuickJumper?:
    | boolean
    | {
        goButton?: React.ReactNode;
      };
  showTotal?: (total: number, range: [number, number]) => React.ReactNode;
  size?: string;
  simple?: boolean;
  style?: React.CSSProperties;
  locale?: Object;
  className?: string;
  prefixCls?: string;
  selectPrefixCls?: string;
  itemRender?: (
    page: number,
    type: 'page' | 'prev' | 'next' | 'jump-prev' | 'jump-next',
    originalElement: React.ReactElement<HTMLElement>
  ) => React.ReactNode;
  role?: string;
  showLessItems?: boolean;
};

/** 分页初始化值 */
const initPagination: any = {
  current: 1,
  pageSize: 25,
  defaultPageSize: 25,
  showQuickJumper: true,
  showSizeChanger: true,
  pageSizeOptions: ['25', '50', '100'],
  showTotal: (total: number) => `共${total}条`
};

/** 组件props */
interface SearchTableProps {
  /** 表格class名字为了滚动条回到顶部 */
  tableId?: string;
  /** 筛选默认值 */
  defaultFilterParams?: Record<string, any>;
  /** 分页默认值 */
  defaultPaginationParams?: PaginationParams;
  /** 是否禁止第一次自动请求 */
  disabledFirst?: boolean;
  /** 请求函数 */
  service?: (params: Record<string, any>) => Promise<{ total: number; totalPages: number; list: any[] }>;
}

const useSearchTable = (props: SearchTableProps) => {
  const { defaultPaginationParams, defaultFilterParams, service, disabledFirst = false, tableId } = props;

  /** 数据加载loading */
  const [loading, setLoading] = useState<boolean>(false);
  /** 表格数据 */
  const [tableData, setTableData] = useState<Array<Record<string, any>>>([]);
  /** 分页数据 */
  const [pagination, setPagination] = useState<PaginationParams>({
    ...initPagination,
    ...defaultPaginationParams
  });
  /** 筛选数据 */
  const [filterParams, setFilterParams] = useState<Record<string, any>>(defaultFilterParams || {});
  /** 是否执行过初始请求 */
  const isInitQuery = useRef(false);

  /** 选择数据 */
  // const [selectRowKeys, setSelectRowKeys] = useState<React.Key[]>([]);

  /** 行选择参数 */
  // const rowSelectionParams = {
  //   fixed: true,
  //   preserveSelectedRowKeys: true,
  //   onChange: (selectKeys: React.Key[]) => {
  //     setSelectRowKeys(selectKeys);
  //   },
  //   selectedRowKeys: selectRowKeys,
  // };

  /** 加载数据 */
  const onSearch = async (paginationParam: PaginationParams) => {
    try {
      if (!service) {
        return;
      }
      setLoading(true);
      const { current, pageSize } = paginationParam;
      const mergeParams = {
        ...filterParams,
        pageIndex: current,
        pageSize
      };
      const res = await service(mergeParams);
      const list = res && res.list ? res.list : [];
      // if (list.length === 0 && current !== 1 && current != null) {
      //   onReload(current - 1);
      //   return;
      // }
      setTableData(list);
      setPagination((value: any) => {
        return {
          ...value,
          current,
          pageSize,
          total: res.total,
          totalPages: res.totalPages
        };
      });
      onScrollToTop();
    } catch (error) {
      console.info(error);
    } finally {
      setLoading(false);
    }
  };

  /** 重新加载 */
  const onReload = (page?: number, pageSize?: number) => {
    const paginationParam = {
      ...pagination,
      current: page || pagination.current,
      pageSize: pageSize || pagination.pageSize
    };
    onSearch(paginationParam);
    setPagination(paginationParam);
    // setSelectRowKeys([]);
  };

  /** 搜索改变 */
  useEffect(() => {
    if (!filterParams) {
      return;
    }
    if (disabledFirst && !isInitQuery.current) {
      isInitQuery.current = true;
      return;
    }
    onReload(1);
  }, [filterParams]);

  /** 切换分页 */
  const onPageChange = (page: number, pageSize?: number) => {
    const paginationParam = {
      ...pagination,
      current: page,
      pageSize: pageSize || pagination.pageSize
    };
    onSearch(paginationParam);
    setPagination(paginationParam);
  };

  /** 切换分页大小 */
  const onShowSizeChange = (current: number, size: number) => {
    const paginationParam = {
      ...pagination,
      current: 1,
      pageSize: size
    };
    onSearch(paginationParam);
    setPagination(paginationParam);
  };

  /** 搜索 */
  const onFilterChange = (params: any, isCover?: boolean) => {
    setFilterParams((value) => {
      if (isCover) {
        return {
          ...params,
          current: 1,
          pageIndex: 1,
          pageSize: initPagination.pageSize
        };
      }
      return { ...value, ...params };
    });
    setFilterParams((value) => {
      if (isCover) {
        return {
          ...params,
          pageIndex: 1,
          pageSize: initPagination.pageSize
        };
      }
      return { ...value, ...params };
    });
  };

  /** 设置滚动条到顶部 */
  const onScrollToTop = () => {};

  /** 直接修改数据（临时处理列表状态使用） */
  const onSetTableData = (data = []) => {
    setTableData(data);
  };

  return {
    loading,
    tableData,
    pagination,
    filterParams,
    onPageChange,
    onShowSizeChange,
    onFilterChange,
    onReload,
    onSetTableData
    // rowSelectionParams,
    // selectRowKeys,
    // setSelectRowKeys,
  };
};

export default useSearchTable;
