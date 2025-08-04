import { Input, Picker } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import { useDidShow } from '@tarojs/taro';
import React, { useEffect, useRef } from 'react';
import { shallowEqual, useSelector } from 'react-redux';

import type { RootState } from '@/store';
import usePropsValue from '@/utils/hooks/use-props-value';

import styles from './index.module.scss';

const findTreePath = (treeData: any, pathValues: any) => {
  // 深拷贝原始数据避免修改
  const clonedData = JSON.parse(JSON.stringify(treeData));

  function findPath(nodes: any, path: any) {
    if (!path.length) return [];

    const currentValue = path[0];
    const foundNode = nodes.find((node: any) => node.value === currentValue);

    if (!foundNode) return null;

    if (path.length === 1) {
      // 返回匹配节点的克隆（不包含无关的子节点）
      return {
        value: foundNode.value,
        label: foundNode.label,
        children: foundNode.children ? [] : undefined
      };
    }

    if (!foundNode.children) {
      // 如果路径还有但节点没有children，返回null表示不匹配
      return null;
    }

    const childResult: any = findPath(foundNode.children, path.slice(1));
    if (!childResult) return null;

    return {
      value: foundNode.value,
      label: foundNode.label,
      children: [childResult]
    };
  }

  const result = [];
  for (const node of clonedData) {
    const matched = findPath([node], pathValues);
    if (matched) {
      result.push(matched);
    }
  }

  return result;
};

type ComponentProps = {
  placeholder?: string;
  value?: any[];
  defaultValue?: any[];
  disabled?: boolean;
  onChange?: (value: any[]) => void;
  onCancel?: () => void;
};

const Component: React.FC<ComponentProps> = (props) => {
  const { areaDict } = useSelector((state: RootState) => state.dict, shallowEqual);

  const { onChange, disabled, onCancel } = props;

  const pickerRef = useRef<any>(null);

  const [value, setValue] = usePropsValue({
    value: props.value,
    defaultValue: props.defaultValue || []
  });

  useEffect(() => {
    pickerRef.current?.toggle();
  }, [value]);

  return (
    <View className={styles['component']}>
      <Picker
        data={areaDict}
        cols={3}
        value={value}
        onChange={(res) => {
          const items = findTreePath(areaDict, res);
          onChange?.(items);
        }}
        ref={(ref) => {
          pickerRef.current = ref;
        }}
        onVisibleChange={(visible) => {
          if (!visible) {
            onCancel?.();
          }
        }}
      ></Picker>
    </View>
  );
};

export default Component;
