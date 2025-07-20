import { mergeTheme } from '@/theme';
import { Icon, Modal } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useEffect, useRef, useState } from 'react';
import { ScrollView } from 'react-native';
import { type TreeNode, TreeView, type TreeViewRef } from 'react-native-tree-multi-select';

import { iconSize } from '@/utils/const';
import { pxTransformNumber } from '@/utils/tools';

import { queryGroupTree } from '@/services/common';

import styles from './index.module.scss';

type listType = {
  dataKey: string;
  dataValue: string;
  disabled?: boolean;
  [key: string]: any;
};

type Props = {
  // 取消事件
  onCancel: () => void;
  // 确认事件
  onConfirm: (data: listType[]) => void;
  // 展示顶部左侧取消按钮  --默认展示底部
  isHeaderCancel?: boolean;
  // 单选还是多选  -- 默认单选
  mode?: 'single' | 'multiple';
  // 默认选中数据  -- id[]
  defaultSelectData?: string[];
  // 顶部标题
  headerText?: string;
};

const ModalPopup = (props: Props) => {
  const {
    onCancel,
    onConfirm,
    isHeaderCancel = false,
    mode = 'single',
    defaultSelectData,
    headerText = '请选择部门'
  } = props;

  const [groupTree, setGroupTree] = useState<any[]>([]);

  const treeViewRef = useRef<TreeViewRef | null>(null);

  // const groupTree = [
  //   {
  //     id: '202408274110000003',
  //     name: '测试可见性专用部门',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: '',
  //     leaderName: '',
  //     sort: 0,
  //     fullGroupName: '微知数科/测试可见性专用部门',
  //     organizationalGroupRespMap: null,
  //     children: [
  //       {
  //         id: '202408288910000000',
  //         name: '部门1',
  //         parentGroupCode: '202408274110000003',
  //         leaderCode: '',
  //         leaderName: '',
  //         sort: 0,
  //         fullGroupName: '微知数科/测试可见性专用部门/部门1',
  //         organizationalGroupRespMap: null,
  //         children: []
  //       }
  //     ]
  //   },
  //   {
  //     id: '202410106410000016',
  //     name: '招聘一部',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: '',
  //     leaderName: '',
  //     sort: 0,
  //     fullGroupName: '微知数科/招聘一部',
  //     organizationalGroupRespMap: null,
  //     children: [
  //       {
  //         id: '202410106410000017',
  //         name: '饶慧的部门',
  //         parentGroupCode: '202410106410000016',
  //         leaderCode: '',
  //         leaderName: '',
  //         sort: 0,
  //         fullGroupName: '微知数科/招聘一部/饶慧的部门',
  //         organizationalGroupRespMap: null,
  //         children: [
  //           {
  //             id: '202502207110000000',
  //             name: '饶慧部门四',
  //             parentGroupCode: '202410106410000017',
  //             leaderCode: '',
  //             leaderName: '',
  //             sort: 0,
  //             fullGroupName: '微知数科/招聘一部/饶慧的部门/饶慧部门四',
  //             organizationalGroupRespMap: null,
  //             children: [
  //               {
  //                 id: '202502207110000001',
  //                 name: '五',
  //                 parentGroupCode: '202502207110000000',
  //                 leaderCode: '',
  //                 leaderName: '',
  //                 sort: 0,
  //                 fullGroupName: '微知数科/招聘一部/饶慧的部门/饶慧部门四/五',
  //                 organizationalGroupRespMap: null,
  //                 children: [
  //                   {
  //                     id: '202502207110000007',
  //                     name: '六',
  //                     parentGroupCode: '202502207110000001',
  //                     leaderCode: '',
  //                     leaderName: '',
  //                     sort: 0,
  //                     fullGroupName: '微知数科/招聘一部/饶慧的部门/饶慧部门四/五/六',
  //                     organizationalGroupRespMap: null,
  //                     children: []
  //                   }
  //                 ]
  //               }
  //             ]
  //           }
  //         ]
  //       }
  //     ]
  //   },
  //   {
  //     id: '202411206510000000',
  //     name: '测测试',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: '',
  //     leaderName: '',
  //     sort: 0,
  //     fullGroupName: '微知数科/测测试',
  //     organizationalGroupRespMap: null,
  //     children: []
  //   },
  //   {
  //     id: '202308295510000004',
  //     name: '解决方案部修改',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: '',
  //     leaderName: '',
  //     sort: 0,
  //     fullGroupName: '微知数科/解决方案部修改',
  //     organizationalGroupRespMap: null,
  //     children: []
  //   },
  //   {
  //     id: '202308256610000000',
  //     name: '华中战区',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: '',
  //     leaderName: '',
  //     sort: 0,
  //     fullGroupName: '微知数科/华中战区',
  //     organizationalGroupRespMap: null,
  //     children: []
  //   },
  //   {
  //     id: '202303076810000000',
  //     name: '技术部',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: '202308106410000000',
  //     leaderName: '添加一个不存在的用户',
  //     sort: 1,
  //     fullGroupName: '微知数科/技术部',
  //     organizationalGroupRespMap: null,
  //     children: [
  //       {
  //         id: '202308156810000000',
  //         name: '2222',
  //         parentGroupCode: '202303076810000000',
  //         leaderCode: null,
  //         leaderName: '',
  //         sort: 0,
  //         fullGroupName: '微知数科/技术部/2222',
  //         organizationalGroupRespMap: null,
  //         children: []
  //       },
  //       {
  //         id: '202303067310000000',
  //         name: '啊啊啊啊啊啊啊啊啊啊啊啊',
  //         parentGroupCode: '202303076810000000',
  //         leaderCode: null,
  //         leaderName: '',
  //         sort: 1,
  //         fullGroupName: '微知数科/技术部/啊啊啊啊啊啊啊啊啊啊啊啊',
  //         organizationalGroupRespMap: null,
  //         children: [
  //           {
  //             id: '202303109310000000',
  //             name: '测试技术部子部门',
  //             parentGroupCode: '202303067310000000',
  //             leaderCode: '',
  //             leaderName: '',
  //             sort: 0,
  //             fullGroupName: '微知数科/技术部/啊啊啊啊啊啊啊啊啊啊啊啊/测试技术部子部门',
  //             organizationalGroupRespMap: null,
  //             children: []
  //           }
  //         ]
  //       },
  //       {
  //         id: '202303076810000009',
  //         name: '测试技术部新增子部门',
  //         parentGroupCode: '202303076810000000',
  //         leaderCode: null,
  //         leaderName: '',
  //         sort: 2,
  //         fullGroupName: '微知数科/技术部/测试技术部新增子部门',
  //         organizationalGroupRespMap: null,
  //         children: []
  //       }
  //     ]
  //   },
  //   {
  //     id: '202308156510000000',
  //     name: '测试新添加部门',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: '0',
  //     leaderName: '',
  //     sort: 2,
  //     fullGroupName: '微知数科/测试新添加部门',
  //     organizationalGroupRespMap: null,
  //     children: []
  //   },
  //   {
  //     id: '202309085910000003',
  //     name: '测试部门排序',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: '',
  //     leaderName: '',
  //     sort: 2,
  //     fullGroupName: '微知数科/测试部门排序',
  //     organizationalGroupRespMap: null,
  //     children: []
  //   },
  //   {
  //     id: '202302277710000000',
  //     name: '客户服务部ABCD',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: '202302276010000000',
  //     leaderName: '张三05',
  //     sort: 3,
  //     fullGroupName: '微知数科/客户服务部ABCD',
  //     organizationalGroupRespMap: null,
  //     children: [
  //       {
  //         id: '202308225910000002',
  //         name: '添加部门',
  //         parentGroupCode: '202302277710000000',
  //         leaderCode: null,
  //         leaderName: '',
  //         sort: 0,
  //         fullGroupName: '微知数科/客户服务部ABCD/添加部门',
  //         organizationalGroupRespMap: null,
  //         children: []
  //       },
  //       {
  //         id: '202303034410000003',
  //         name: '技术部1-添加子部门',
  //         parentGroupCode: '202302277710000000',
  //         leaderCode: null,
  //         leaderName: '',
  //         sort: 1,
  //         fullGroupName: '微知数科/客户服务部ABCD/技术部1-添加子部门',
  //         organizationalGroupRespMap: null,
  //         children: []
  //       },
  //       {
  //         id: '202302277710000008',
  //         name: '开发部',
  //         parentGroupCode: '202302277710000000',
  //         leaderCode: null,
  //         leaderName: null,
  //         sort: 1,
  //         fullGroupName: '微知数科/客户服务部ABCD/开发部',
  //         organizationalGroupRespMap: null,
  //         children: [
  //           {
  //             id: '202302284310000000',
  //             name: '销售一部',
  //             parentGroupCode: '202302277710000008',
  //             leaderCode: null,
  //             leaderName: '',
  //             sort: 0,
  //             fullGroupName: '微知数科/客户服务部ABCD/开发部/销售一部',
  //             organizationalGroupRespMap: null,
  //             children: []
  //           }
  //         ]
  //       },
  //       {
  //         id: '202302284110000000',
  //         name: '数据部',
  //         parentGroupCode: '202302277710000000',
  //         leaderCode: null,
  //         leaderName: null,
  //         sort: 2,
  //         fullGroupName: '微知数科/客户服务部ABCD/数据部',
  //         organizationalGroupRespMap: null,
  //         children: []
  //       },
  //       {
  //         id: '202303076510000003',
  //         name: '测试新增',
  //         parentGroupCode: '202302277710000000',
  //         leaderCode: '202303036010000004',
  //         leaderName: '测试1',
  //         sort: 2,
  //         fullGroupName: '微知数科/客户服务部ABCD/测试新增',
  //         organizationalGroupRespMap: null,
  //         children: []
  //       },
  //       {
  //         id: '202303023810000000',
  //         name: '技术部',
  //         parentGroupCode: '202302277710000000',
  //         leaderCode: null,
  //         leaderName: null,
  //         sort: 4,
  //         fullGroupName: '微知数科/客户服务部ABCD/技术部',
  //         organizationalGroupRespMap: null,
  //         children: [
  //           {
  //             id: '202303025610000002',
  //             name: 'JAVA开发部',
  //             parentGroupCode: '202303023810000000',
  //             leaderCode: null,
  //             leaderName: null,
  //             sort: 1,
  //             fullGroupName: '微知数科/客户服务部ABCD/技术部/JAVA开发部',
  //             organizationalGroupRespMap: null,
  //             children: [
  //               {
  //                 id: '202308147110000007',
  //                 name: 'java开发一部',
  //                 parentGroupCode: '202303025610000002',
  //                 leaderCode: null,
  //                 leaderName: '',
  //                 sort: 0,
  //                 fullGroupName: '微知数科/客户服务部ABCD/技术部/JAVA开发部/java开发一部',
  //                 organizationalGroupRespMap: null,
  //                 children: [
  //                   {
  //                     id: '202308147110000008',
  //                     name: 'java开发一部分组1',
  //                     parentGroupCode: '202308147110000007',
  //                     leaderCode: null,
  //                     leaderName: '',
  //                     sort: 0,
  //                     fullGroupName: '微知数科/客户服务部ABCD/技术部/JAVA开发部/java开发一部/java开发一部分组1',
  //                     organizationalGroupRespMap: null,
  //                     children: [
  //                       {
  //                         id: '202308147110000009',
  //                         name: 'java开发一部分组2',
  //                         parentGroupCode: '202308147110000008',
  //                         leaderCode: null,
  //                         leaderName: '',
  //                         sort: 0,
  //                         fullGroupName:
  //                           '微知数科/客户服务部ABCD/技术部/JAVA开发部/java开发一部/java开发一部分组1/java开发一部分组2',
  //                         organizationalGroupRespMap: null,
  //                         children: [
  //                           {
  //                             id: '202308147110000010',
  //                             name: 'java开发一部分组3',
  //                             parentGroupCode: '202308147110000009',
  //                             leaderCode: null,
  //                             leaderName: '',
  //                             sort: 0,
  //                             fullGroupName:
  //                               '微知数科/客户服务部ABCD/技术部/JAVA开发部/java开发一部/java开发一部分组1/java开发一部分组2/java开发一部分组3',
  //                             organizationalGroupRespMap: null,
  //                             children: [
  //                               {
  //                                 id: '202308147110000011',
  //                                 name: 'java开发一部分组9',
  //                                 parentGroupCode: '202308147110000010',
  //                                 leaderCode: null,
  //                                 leaderName: '',
  //                                 sort: 0,
  //                                 fullGroupName:
  //                                   '微知数科/客户服务部ABCD/技术部/JAVA开发部/java开发一部/java开发一部分组1/java开发一部分组2/java开发一部分组3/java开发一部分组9',
  //                                 organizationalGroupRespMap: null,
  //                                 children: [
  //                                   {
  //                                     id: '202308147210000000',
  //                                     name: 'java开发一部分组10',
  //                                     parentGroupCode: '202308147110000011',
  //                                     leaderCode: '202311154310000000',
  //                                     leaderName: '饶慧的下级',
  //                                     sort: 0,
  //                                     fullGroupName:
  //                                       '微知数科/客户服务部ABCD/技术部/JAVA开发部/java开发一部/java开发一部分组1/java开发一部分组2/java开发一部分组3/java开发一部分组9/java开发一部分组10',
  //                                     organizationalGroupRespMap: null,
  //                                     children: []
  //                                   }
  //                                 ]
  //                               }
  //                             ]
  //                           }
  //                         ]
  //                       }
  //                     ]
  //                   }
  //                 ]
  //               }
  //             ]
  //           }
  //         ]
  //       },
  //       {
  //         id: '202302277710000003',
  //         name: '客服部',
  //         parentGroupCode: '202302277710000000',
  //         leaderCode: null,
  //         leaderName: null,
  //         sort: 5,
  //         fullGroupName: '微知数科/客户服务部ABCD/客服部',
  //         organizationalGroupRespMap: null,
  //         children: []
  //       }
  //     ]
  //   },
  //   {
  //     id: '202308147410000007',
  //     name: '业务部，微知数科',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: null,
  //     leaderName: null,
  //     sort: 3,
  //     fullGroupName: '微知数科/业务部，微知数科',
  //     organizationalGroupRespMap: null,
  //     children: [
  //       {
  //         id: '202308147410000008',
  //         name: '销售部',
  //         parentGroupCode: '202308147410000007',
  //         leaderCode: null,
  //         leaderName: null,
  //         sort: 0,
  //         fullGroupName: '微知数科/业务部，微知数科/销售部',
  //         organizationalGroupRespMap: null,
  //         children: []
  //       }
  //     ]
  //   },
  //   {
  //     id: '202308284510000000',
  //     name: '测试bi数据',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: '',
  //     leaderName: '',
  //     sort: 3,
  //     fullGroupName: '微知数科/测试bi数据',
  //     organizationalGroupRespMap: null,
  //     children: [
  //       {
  //         id: '202308284510000001',
  //         name: '测试bi数据-二级',
  //         parentGroupCode: '202308284510000000',
  //         leaderCode: '',
  //         leaderName: '',
  //         sort: 0,
  //         fullGroupName: '微知数科/测试bi数据/测试bi数据-二级',
  //         organizationalGroupRespMap: null,
  //         children: [
  //           {
  //             id: '202308285610000000',
  //             name: '测试bi数据-三级部门',
  //             parentGroupCode: '202308284510000001',
  //             leaderCode: '',
  //             leaderName: '',
  //             sort: 0,
  //             fullGroupName: '微知数科/测试bi数据/测试bi数据-二级/测试bi数据-三级部门',
  //             organizationalGroupRespMap: null,
  //             children: [
  //               {
  //                 id: '202308294310000000',
  //                 name: '测试bi数据-四级部门',
  //                 parentGroupCode: '202308285610000000',
  //                 leaderCode: '',
  //                 leaderName: '',
  //                 sort: 0,
  //                 fullGroupName: '微知数科/测试bi数据/测试bi数据-二级/测试bi数据-三级部门/测试bi数据-四级部门',
  //                 organizationalGroupRespMap: null,
  //                 children: []
  //               }
  //             ]
  //           }
  //         ]
  //       }
  //     ]
  //   },
  //   {
  //     id: '202308147810000004',
  //     name: '技术部111',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: null,
  //     leaderName: null,
  //     sort: 7,
  //     fullGroupName: '微知数科/技术部111',
  //     organizationalGroupRespMap: null,
  //     children: []
  //   },
  //   {
  //     id: '202308087610000002',
  //     name: '专用部门-勿动111',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: '',
  //     leaderName: '',
  //     sort: 7,
  //     fullGroupName: '微知数科/专用部门-勿动111',
  //     organizationalGroupRespMap: null,
  //     children: []
  //   },
  //   {
  //     id: '202308055410000001',
  //     name: '饶大大专用部门',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: '202311154310000000',
  //     leaderName: '饶慧的下级',
  //     sort: 8,
  //     fullGroupName: '微知数科/饶大大专用部门',
  //     organizationalGroupRespMap: null,
  //     children: []
  //   },
  //   {
  //     id: '202308147510000003',
  //     name: '财务部1',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: '',
  //     leaderName: '',
  //     sort: 9,
  //     fullGroupName: '微知数科/财务部1',
  //     organizationalGroupRespMap: null,
  //     children: [
  //       {
  //         id: '202308147510000004',
  //         name: '人事部',
  //         parentGroupCode: '202308147510000003',
  //         leaderCode: null,
  //         leaderName: null,
  //         sort: 0,
  //         fullGroupName: '微知数科/财务部1/人事部',
  //         organizationalGroupRespMap: null,
  //         children: []
  //       }
  //     ]
  //   },
  //   {
  //     id: '202308226310000000',
  //     name: '华北战区',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: null,
  //     leaderName: '',
  //     sort: 10,
  //     fullGroupName: '微知数科/华北战区',
  //     organizationalGroupRespMap: null,
  //     children: [
  //       {
  //         id: '202308233710000000',
  //         name: 'AAA',
  //         parentGroupCode: '202308226310000000',
  //         leaderCode: null,
  //         leaderName: '',
  //         sort: 0,
  //         fullGroupName: '微知数科/华北战区/AAA',
  //         organizationalGroupRespMap: null,
  //         children: []
  //       }
  //     ]
  //   },
  //   {
  //     id: '202308105710000003',
  //     name: '导入测试部门',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: null,
  //     leaderName: null,
  //     sort: 10,
  //     fullGroupName: '微知数科/导入测试部门',
  //     organizationalGroupRespMap: null,
  //     children: []
  //   },
  //   {
  //     id: '202303086310000067',
  //     name: '业务部',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: null,
  //     leaderName: '',
  //     sort: 13,
  //     fullGroupName: '微知数科/业务部',
  //     organizationalGroupRespMap: null,
  //     children: [
  //       {
  //         id: '202303133810000000',
  //         name: '测试新增',
  //         parentGroupCode: '202303086310000067',
  //         leaderCode: null,
  //         leaderName: '',
  //         sort: 0,
  //         fullGroupName: '微知数科/业务部/测试新增',
  //         organizationalGroupRespMap: null,
  //         children: []
  //       },
  //       {
  //         id: '202303086310000068',
  //         name: 'KKKKK',
  //         parentGroupCode: '202303086310000067',
  //         leaderCode: null,
  //         leaderName: null,
  //         sort: 0,
  //         fullGroupName: '微知数科/业务部/KKKKK',
  //         organizationalGroupRespMap: null,
  //         children: []
  //       }
  //     ]
  //   },
  //   {
  //     id: '202302277710000004',
  //     name: '财务部',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: '202303036810000000',
  //     leaderName: '测试4',
  //     sort: 14,
  //     fullGroupName: '微知数科/财务部',
  //     organizationalGroupRespMap: null,
  //     children: []
  //   },
  //   {
  //     id: '202302277710000001',
  //     name: '业务部',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: '202303036810000000',
  //     leaderName: '张三05',
  //     sort: 15,
  //     fullGroupName: '微知数科/业务部',
  //     organizationalGroupRespMap: null,
  //     children: []
  //   },
  //   {
  //     id: '202308147810000005',
  //     name: '人事部111',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: '202308106410000000',
  //     leaderName: '添加一个不存在的用户',
  //     sort: 15,
  //     fullGroupName: '微知数科/人事部111',
  //     organizationalGroupRespMap: null,
  //     children: []
  //   },
  //   {
  //     id: '202302277710000002',
  //     name: '销售部',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: null,
  //     leaderName: '',
  //     sort: 16,
  //     fullGroupName: '微知数科/销售部',
  //     organizationalGroupRespMap: null,
  //     children: [
  //       {
  //         id: '202302284310000003',
  //         name: '销售三部',
  //         parentGroupCode: '202302277710000002',
  //         leaderCode: null,
  //         leaderName: null,
  //         sort: 1,
  //         fullGroupName: '微知数科/销售部/销售三部',
  //         organizationalGroupRespMap: null,
  //         children: []
  //       },
  //       {
  //         id: '202302284310000001',
  //         name: '销售二部',
  //         parentGroupCode: '202302277710000002',
  //         leaderCode: null,
  //         leaderName: null,
  //         sort: 2,
  //         fullGroupName: '微知数科/销售部/销售二部',
  //         organizationalGroupRespMap: null,
  //         children: []
  //       }
  //     ]
  //   },
  //   {
  //     id: '202302277710000005',
  //     name: '人事部',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: null,
  //     leaderName: '',
  //     sort: 17,
  //     fullGroupName: '微知数科/人事部',
  //     organizationalGroupRespMap: null,
  //     children: []
  //   },
  //   {
  //     id: '202303034410000004',
  //     name: '测试添加子部门',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: '202303036010000000',
  //     leaderName: '测试1',
  //     sort: 18,
  //     fullGroupName: '微知数科/测试添加子部门',
  //     organizationalGroupRespMap: null,
  //     children: []
  //   },
  //   {
  //     id: '202307146910000001',
  //     name: '测试一下部门11',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: null,
  //     leaderName: '',
  //     sort: 19,
  //     fullGroupName: '微知数科/测试一下部门11',
  //     organizationalGroupRespMap: null,
  //     children: [
  //       {
  //         id: '202307146910000002',
  //         name: '他的下一级',
  //         parentGroupCode: '202307146910000001',
  //         leaderCode: null,
  //         leaderName: '',
  //         sort: 0,
  //         fullGroupName: '微知数科/测试一下部门11/他的下一级',
  //         organizationalGroupRespMap: null,
  //         children: []
  //       }
  //     ]
  //   },
  //   {
  //     id: '202308149210000001',
  //     name: '测试呀呀呀',
  //     parentGroupCode: '202302174310000000',
  //     leaderCode: null,
  //     leaderName: '',
  //     sort: 20,
  //     fullGroupName: '微知数科/测试呀呀呀',
  //     organizationalGroupRespMap: null,
  //     children: []
  //   }
  // ];

  // 选择的节点
  const selectData = useRef<any[]>([]);

  useEffect(() => {
    selectData.current = defaultSelectData || [];
    queryGroupTreeList();
  }, [defaultSelectData]);

  function renameKeys(data: any[]) {
    return data.map((item) => {
      // 创建新对象，复制现有属性并重命名
      const newItem = {
        id: item.groupCode,
        name: item.groupName,
        ...item
      };

      // 递归处理children
      if (item.children && item.children.length > 0) {
        newItem.children = renameKeys(item.children);
      }

      return newItem;
    });
  }

  const queryGroupTreeList = async () => {
    try {
      const res: any = await queryGroupTree();
      // 递归修改

      setGroupTree(renameKeys(res.data?.children) || []);
    } catch (error) {
      console.log(error);
    }
  };

  // 递归查找子节点名称
  const findNodeById = (tree: any, targetId: string): any => {
    for (const node of tree) {
      // 只查找最后一级子节点
      if (node.id === targetId && !node?.children.length) {
        return {
          dataKey: node.id,
          dataValue: node.name
        }; // 找到目标节点，直接返回
      }
      if (node.children && node.children.length > 0) {
        const found: any = findNodeById(node.children, targetId); // 递归查找子节点
        if (found && !found.children?.length) {
          // 如果在子节点中找到，返回结果
          return found;
        }
      }
    }
    return null; // 未找到返回 null
  };

  const handleSelectionChange = (_checkedIds: string[]) => {
    selectData.current = _checkedIds || [];
  };
  const handleExpanded = (expandedIds: string[]) => {
    console.log('22222', expandedIds);
  };

  return (
    <Modal
      modalType='portal'
      visible
      animationDuration={600}
      popup
      animationType='slide-up'
      style={{
        backgroundColor: 'transparent'
      }}
    >
      <View
        className={`${styles.page}`}
        onClick={() => {
          onCancel?.();
        }}
      >
        <View
          className={`${styles['page__content']}`}
          onClick={(e) => {
            e.stopPropagation?.();
          }}
        >
          <View className={`${styles['page__content__header']} flex flex-row justify-between items-center line-bottom`}>
            <View
              className={`${styles['page__content__header__cancel']} fs-28`}
              style={{ opacity: isHeaderCancel ? 1 : 0 }}
              onClick={() => {
                onCancel();
              }}
            >
              取消
            </View>
            <View className='text-content fs-32'>{headerText}</View>
            <View
              className={`${styles['page__content__header__confirm']} fs-28`}
              onClick={() => {
                if (selectData.current.length === 0) {
                  Taro.showToast({
                    icon: 'error',
                    title: '请至少选择一条数据！',
                    duration: 2000
                  });
                  return;
                }
                const arr: any[] = selectData.current
                  ?.map((item) => findNodeById(groupTree, item))
                  .filter((item) => item);
                onConfirm(arr);
              }}
            >
              确认
            </View>
          </View>
          <View className={`${styles['page__content__container']}`}>
            <ScrollView
              style={{
                backgroundColor: '#fff',
                height: Taro.getSystemInfoSync().windowHeight - pxTransformNumber(300)
              }}
            >
              <TreeView
                ref={treeViewRef}
                preselectedIds={selectData.current}
                indentationMultiplier={30}
                data={groupTree}
                onCheck={handleSelectionChange}
                onExpand={handleExpanded}
                ExpandCollapseIconComponent={(expandCollapse) => {
                  return (
                    <View className='flex text-link flex-row'>
                      {expandCollapse.isExpanded ? (
                        <View className='flex text-link flex-row'>
                          收起
                          <Icon name='down' size={iconSize} color={mergeTheme.color_link} />
                        </View>
                      ) : (
                        <View className='flex text-link flex-row'>
                          展开
                          <Icon name='right' size={iconSize} color={mergeTheme.color_link} />
                        </View>
                      )}
                    </View>
                  );
                }}
                checkBoxViewStyleProps={{
                  textProps: {
                    style: {
                      fontSize: pxTransformNumber(30),
                      color: '#333',
                      width: '100%'
                    }
                  }
                }}
              />
            </ScrollView>
            {!isHeaderCancel && (
              <View
                className={`${styles['page__content__container__item']} flex flex-col justify-center items-center`}
                onClick={() => {
                  onCancel();
                }}
              >
                <View className={`${styles['page__content__container__underline']}`}></View>
                <View className={`${styles['page__content__header__cancel']} fs-28`}>取消</View>
              </View>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ModalPopup;
