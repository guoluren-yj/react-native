import { Icon } from '@ant-design/react-native';
import { Image, Text, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import dayjs from 'dayjs';
import { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import { useSelector } from 'react-redux';

import { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import { getTenantId } from '@/utils/auth';
import { currentDateToUTC, formatToDate, getUtcTime } from '@/utils/date-util';

import { queryTaskCalendarByHomePage } from '@/services/home';

import { getHomeFilterReq } from '../../model';

import UpIcon from '../../../../../assets/images/home_up.png';

import styles from './index.module.scss';

const INITIAL_DATE = dayjs(new Date()).format('YYYY-MM-DD');

/**
 * 获取当前周的7天日期（必须全部属于当前月）
 * @returns {Array|null} 返回包含7天日期的数组（格式：YYYY-MM-DD），如果跨月则返回null
 */
const getCurrentWeekDates = (selectedToday: string) => {
  const today = dayjs(selectedToday);
  const currentMonth = today.month();

  // 获取本周日（开始）和下周六（结束）
  const startOfWeek = today.startOf('week'); // 周日
  // const endOfWeek = today.endOf('week'); // 周六

  // 生成完整7天日期（非本月日期标记为null）
  const weekDates = [];
  let currentDay = startOfWeek;

  for (let i = 0; i < 7; i++) {
    weekDates.push(currentDay.month() === currentMonth ? currentDay.format('YYYY-MM-DD') : null);
    currentDay = currentDay.add(1, 'day');
  }

  return weekDates;
};

type TProps = {
  isFilter: boolean;
  currentSelectAction: (date: string) => void;
};

const Calender = forwardRef((props: TProps, ref: any) => {
  const { t } = useTranslation(['home']);
  const monthNames = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];

  const dayNamesShort = [
    t('home.list.week.day'),
    t('home.list.week.one'),
    t('home.list.week.two'),
    t('home.list.week.three'),
    t('home.list.week.four'),
    t('home.list.week.five'),
    t('home.list.week.six')
  ];

  LocaleConfig.locales['zh'] = {
    monthNames,
    monthNamesShort: monthNames,
    dayNames: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'],
    dayNamesShort
  };

  LocaleConfig.defaultLocale = 'zh';

  const ThemeColor = mergeTheme.brand_primary;
  const homeFilter = useSelector((state: RootState) => state.home.homeFilter);
  const { currentSelectAction, isFilter } = props;
  const [isWeek, setIsWeek] = useState<boolean>(true);
  const [selected, setSelected] = useState(INITIAL_DATE);
  const [current, setCurrent] = useState(INITIAL_DATE);
  const [weekList, setWeekList] = useState(getCurrentWeekDates(INITIAL_DATE));
  const [tipDays, setTipDays] = useState<any>({});

  useImperativeHandle(ref, () => ({
    loadData
  }));

  const loadData = () => {
    getTaskCalenda(selected);
  };

  useEffect(() => {
    if (selected) {
      setWeekList(getCurrentWeekDates(selected));
      currentSelectAction(selected);
    }
  }, [selected]);

  const changeCalender = () => {
    setIsWeek(!isWeek);
  };

  const onDayPress = useCallback((day: any) => {
    setSelected(day.dateString);
  }, []);

  const markedDates = useMemo(() => {
    const dotItem = tipDays[selected] || {};
    let newDotItem = { ...dotItem };
    if (newDotItem) {
      newDotItem.dotColor = 'white';
    }
    return {
      [selected]: {
        ...newDotItem,
        selected: true,
        selectedColor: ThemeColor // 选择颜色
      }
    };
  }, [selected, tipDays, ThemeColor]);

  const renderTimeView = (data: any[], isDate: boolean = false) => {
    return (
      <View
        className={styles['calender__week']}
        style={{
          paddingLeft: 5,
          paddingRight: 5
        }}
      >
        {data.map((item, index) => {
          const day = !isDate ? item : item ? dayjs(item).format('DD') : '';
          const isSelect = markedDates[item];
          const dotStyle = isSelect ? { borderRadius: 16, backgroundColor: ThemeColor } : {};
          const dotDate = tipDays[item];
          let newDotDate: any = {};
          const selectDot = markedDates[item];
          if (selectDot) {
            newDotDate = { ...dotDate };
            newDotDate.dotColor = 'white';
          }
          return (
            <View
              style={{
                alignSelf: 'stretch',
                alignItems: 'center',
                justifyContent: 'center',
                width: 32,
                height: 32,
                ...dotStyle
              }}
              key={index}
              onClick={() => {
                if (isDate && item) {
                  setSelected(item);
                }
              }}
            >
              <Text style={{ color: isSelect ? '#ffffff' : '#333' }}>{day}</Text>
              {isDate && dotDate && (
                <View
                  style={{
                    backgroundColor: newDotDate?.dotColor || dotDate.dotColor,
                    width: 4,
                    height: 4,
                    borderRadius: 2
                  }}
                />
              )}
            </View>
          );
        })}
      </View>
    );
  };

  const ChangeCalenderView = () => {
    return (
      <View className={`${styles['calender__change']} flex flex-row items-center`}>
        <View className='flex flex-row items-center'>
          <View
            className={styles['calender__change-bt-box']}
            onClick={() => {
              const newCurrent = dayjs(current).subtract(1, 'month').format('YYYY-MM-DD');
              setSelected(newCurrent);
              setCurrent(newCurrent);
              getTaskCalenda(newCurrent);
            }}
          >
            <Icon name='left' size='xs' color='#c3c3c3' />
          </View>
          <Text className={styles['calender__change-title']}>
            {dayjs(selected).format(`YY[${t('home.list.year')}]MM[${t('home.list.month')}]`)}
          </Text>
          <View
            className={styles['calender__change-bt-box']}
            onClick={() => {
              const newCurrent = dayjs(current).add(1, 'month').format('YYYY-MM-DD');
              setSelected(newCurrent);
              setCurrent(newCurrent);
              getTaskCalenda(newCurrent);
            }}
          >
            <Icon name='right' size='xs' color='#c3c3c3' />
          </View>
        </View>
        <View
          className={styles['calender__change-right']}
          onClick={() => {
            Taro.navigateTo({ url: '/pages/home/list-filter/index' });
          }}
        >
          <Text
            className={`${styles['calender__change-right-title']}`}
            style={{ color: isFilter ? mergeTheme.brand_primary : mergeTheme.baseTextBtn }}
          >
            {t('home.list.filter')}
          </Text>
          <Icon
            name='filter'
            size='xs'
            style={{ color: isFilter ? mergeTheme.brand_primary : mergeTheme.baseTextBtn }}
          />
        </View>
      </View>
    );
  };

  const getTaskCalenda = async (newCurrent: any) => {
    const taskTime = formatToDate(`${newCurrent}`);
    try {
      const res = await queryTaskCalendarByHomePage({
        pageIndex: 1,
        pageSize: 31,
        taskTime,
        ...getHomeFilterReq(homeFilter)
      });
      if (res.result === 0) {
        const tipDay: any = {};
        const data = res?.data || [];
        if (data.length > 0) {
          data.forEach((item: any) => {
            const itemDate = formatToDate(item);
            if (dayjs(item).isBefore(dayjs(INITIAL_DATE))) {
              tipDay[itemDate] = {
                marked: true, //  显示dot
                dotColor: 'gray' // dot显示的颜色
              };
            } else {
              tipDay[itemDate] = {
                marked: true, //  显示dot
                dotColor: ThemeColor // dot显示的颜色
              };
            }
          });
        }
        setTipDays(tipDay);
      }
    } catch (error) {}
  };

  return (
    <View className={styles['calender']}>
      <ChangeCalenderView />
      {renderTimeView(dayNamesShort)}
      {isWeek ? (
        renderTimeView(weekList, true)
      ) : (
        <Calendar
          initialDate={current}
          theme={{
            backgroundColor: '#ffffff',
            calendarBackground: '#ffffff',
            todayTextColor: '#333'
          }}
          hideExtraDays
          customHeader={() => <View> </View>}
          markedDates={{
            ...tipDays,
            ...markedDates
          }}
          onDayPress={onDayPress}
        />
      )}
      <View className={styles['calender-change-bt']} onClick={changeCalender}>
        <Image src={UpIcon} className={styles['calender-change-bt-up']} />
      </View>
    </View>
  );
});

export default Calender;
