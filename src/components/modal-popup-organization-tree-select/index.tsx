import { Icon, Modal } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { type TreeNode, TreeView, type TreeViewRef } from 'react-native-tree-multi-select';

import { mergeTheme } from '@/theme';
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
  const { t } = useTranslation(['components', 'common']);
  const {
    onCancel,
    onConfirm,
    isHeaderCancel = false,
    mode = 'single',
    defaultSelectData,
    headerText = t('modalPopupOrganizationTreeSelect.headerText')
  } = props;

  const [groupTree, setGroupTree] = useState<any[]>([]);

  const treeViewRef = useRef<TreeViewRef | null>(null);

  // 选择的节点
  const selectData = useRef<any[]>([]);

  useEffect(() => {
    selectData.current = defaultSelectData || [];
    queryGroupTreeList();
  }, [defaultSelectData]);

  useEffect(() => {
    setTimeout(() => {
      treeViewRef?.current?.selectNodes(defaultSelectData || []);
    }, 0);
  }, [groupTree]);

  function renameKeys(data: any[]) {
    return data.map((item) => {
      // 创建新对象，复制现有属性并重命名
      const newItem = {
        id: item.id,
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

      setGroupTree(renameKeys([res.data]) || []);
    } catch (error) {}
  };

  // 递归查找子节点名称
  const findNodeById = (tree: any, targetId: string): any => {
    for (const node of tree) {
      // 只查找最后一级子节点
      if (node.id === targetId) {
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
  const handleExpanded = (expandedIds: string[]) => {};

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
              {t('common:button.cancel')}
            </View>
            <View className='text-content fs-32'>{headerText}</View>
            <View
              className={`${styles['page__content__header__confirm']} fs-28`}
              style={{
                color: mergeTheme.brand_primary
              }}
              onClick={() => {
                if (selectData.current.length === 0) {
                  Taro.showToast({
                    icon: 'error',
                    title: t('common:message.pleaseSelectAtLeastOneData'),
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
              {t('common:button.confirm')}
            </View>
          </View>
          <View className={`${styles['page__content__container']}`}>
            <ScrollView
              scrollX
              scrollY
              scrollWithAnimation
              style={{
                backgroundColor: '#fff',
                minHeight: Taro.getSystemInfoSync().windowHeight - pxTransformNumber(300)
              }}
            >
              <View
                style={{
                  backgroundColor: '#fff',
                  minWidth: 1000
                }}
              >
                <TreeView
                  ref={treeViewRef}
                  preselectedIds={selectData.current}
                  indentationMultiplier={30}
                  data={groupTree}
                  onCheck={handleSelectionChange}
                  onExpand={handleExpanded}
                  checkBoxViewStyleProps={{
                    checkboxProps: {
                      color: mergeTheme.brand_primary
                    },
                    textProps: {
                      style: {
                        fontSize: pxTransformNumber(30),
                        color: '#333',
                        width: '100%'
                      }
                    }
                  }}
                  selectionPropagation={{
                    toChildren: false,
                    toParents: false
                  }}
                  ExpandCollapseIconComponent={(expandCollapse) => {
                    return (
                      <View className='flex text-link flex-row items-center'>
                        {expandCollapse.isExpanded ? (
                          <View
                            className='flex flex-row items-center'
                            style={{
                              color: mergeTheme.brand_primary
                            }}
                          >
                            <Text
                              style={{
                                color: mergeTheme.brand_primary
                              }}
                            >
                              {t('common:button.collapse')}
                            </Text>
                            <Icon name='down' size={iconSize} color={mergeTheme.brand_primary} />
                          </View>
                        ) : (
                          <View
                            className='flex flex-row items-center'
                            style={{
                              color: mergeTheme.brand_primary
                            }}
                          >
                            <Text
                              style={{
                                color: mergeTheme.brand_primary
                              }}
                            >
                              {t('common:button.expand')}
                            </Text>
                            <Icon name='right' size={iconSize} color={mergeTheme.brand_primary} />
                          </View>
                        )}
                      </View>
                    );
                  }}
                />
              </View>
            </ScrollView>
            {!isHeaderCancel && (
              <View
                className={`${styles['page__content__container__item']} flex flex-col justify-center items-center`}
                onClick={() => {
                  onCancel();
                }}
              >
                <View className={`${styles['page__content__container__underline']}`}></View>
                <View className={`${styles['page__content__header__cancel']} fs-28`}>{t('common:button.cancel')}</View>
              </View>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ModalPopup;
