import { SetStateAction, useRef, useState } from 'react';

interface Options<T> {
  value?: T;
  defaultValue: T;
  onChange?: (v: T) => void;
}

const usePropsValue = <T>(options: Options<T>) => {
  const { value, defaultValue, onChange } = options;

  const [updateFlag, setUpdateFlag] = useState({});

  const update = () => {
    setUpdateFlag({});
  };

  const stateRef = useRef<T>(value !== undefined ? value : defaultValue);
  if (value !== undefined) {
    stateRef.current = value;
  }

  const setState = (v: SetStateAction<T>, forceTrigger = false) => {
    const nextValue = typeof v === 'function' ? (v as (prevState: T) => T)(stateRef.current) : v;
    if (!forceTrigger && nextValue === stateRef.current) {
      return;
    }
    stateRef.current = nextValue;
    update();
    onChange && onChange(nextValue);
  };

  return [stateRef.current, setState] as const;
};

export default usePropsValue;
