import useWindowInfo from '@/utils/hooks/use-window-info';

const usePageModel = () => {
  const { statusBarHeight } = useWindowInfo();

  return {
    statusBarHeight
  };
};

export default usePageModel;
