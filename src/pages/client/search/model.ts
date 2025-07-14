import { useEffect, useState } from 'react';

interface model {
  value: string;
  setValue: (value: string) => void;
  border: { borderWidth: number; borderColor: string; color?: string };
  list: any[];
  setList: (list: any[]) => void;
  setBorder: (border: { borderWidth: number; borderColor: string; color?: string }) => void;
  isHistory: boolean;
  setIsHistory: (isHistory: boolean) => void;
  historyData: string[];
  setHistoryData: (historyData: string[]) => void;
}

export default (): model => {
  const [value, setValue] = useState<string>('');
  const [list, setList] = useState<any[]>([1, 2, 3, 5, 5, 5, 5, 5, 5]);
  const [isHistory, setIsHistory] = useState(true);
  const [historyData, setHistoryData] = useState<string[]>([
    '哈哈哈',
    '哈哈哈',
    '哈哈哈',
    '哈哈哈',
    '哈哈哈',
    '哈哈哈',
    '哈哈哈',
    '哈哈哈',
    '哈哈哈',
    '哈哈哈',
    '嘿嘿嘿'
  ]);
  const [border, setBorder] = useState<{ borderWidth: number; borderColor: string; color?: string }>({
    borderWidth: 1,
    borderColor: '#e8e8e8'
  });
  return {
    value,
    border,
    list,
    isHistory,
    setList,
    setValue,
    setBorder,
    setIsHistory,
    historyData,
    setHistoryData
  };
};
