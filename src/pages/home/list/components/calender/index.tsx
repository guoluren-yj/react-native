import { Icon } from '@ant-design/react-native';
import { Image, Text, View } from '@tarojs/components';
import dayjs from 'dayjs';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Calendar, LocaleConfig } from 'react-native-calendars';

import UpIcon from '../../../../../assets/images/home_up.png';

import styles from './index.module.scss';

const monthNames = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];

const dayNamesShort = ['日', '一', '二', '三', '四', '五', '六'];

LocaleConfig.locales['zh'] = {
  monthNames,
  monthNamesShort: monthNames,
  dayNames: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'],
  dayNamesShort
};

LocaleConfig.defaultLocale = 'zh';

const INITIAL_DATE = dayjs(new Date()).format('YYYY-MM-DD');

const ThemeColor = '#2660FF';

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

const Calender = () => {
  const [isWeek, setIsWeek] = useState<boolean>(true);
  const [selected, setSelected] = useState(INITIAL_DATE);
  const [current, setCurrent] = useState(INITIAL_DATE);
  const [weekList, setWeekList] = useState(getCurrentWeekDates(INITIAL_DATE));
  useEffect(() => {
    setWeekList(getCurrentWeekDates(selected));
  }, [selected]);

  const changeCalender = () => {
    setIsWeek(!isWeek);
  };

  const onDayPress = useCallback((day: any) => {
    setSelected(day.dateString);
  }, []);

  const markedDates = useMemo(() => {
    return {
      [selected]: {
        selected: true,
        selectedColor: ThemeColor, // 选择颜色
        marked: true, //  显示dot
        dotColor: 'red' // dot显示的颜色
      }
    };
  }, [selected]);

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
                if (isDate) {
                  setSelected(item);
                }
              }}
            >
              <Text style={{ color: isSelect ? '#ffffff' : '#333' }}>{day}</Text>
              {isDate && <View style={{ backgroundColor: 'red', width: 4, height: 4, borderRadius: 2 }} />}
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
            }}
          >
            <Icon name='left' />
          </View>
          <Text className={styles['calender__change-title']}>{dayjs(selected).format('YY年MM月')}</Text>
          <View
            className={styles['calender__change-bt-box']}
            onClick={() => {
              const newCurrent = dayjs(current).add(1, 'month').format('YYYY-MM-DD');
              setSelected(newCurrent);
              setCurrent(newCurrent);
            }}
          >
            <Icon name='right' />
          </View>
        </View>
        <View className={styles['calender__change-right']}>
          <Text className={styles['calender__change-right-title']}>筛选</Text>
          <Icon name='filter' />
        </View>
      </View>
    );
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
            ...markedDates,
            '2025-07-20': {
              marked: true, //  显示dot
              dotColor: 'red' // dot显示的颜色
            }
          }}
          onDayPress={onDayPress}
        />
      )}
      <View className={styles['calender-change-bt']} onClick={changeCalender}>
        <Image src={UpIcon} className={styles['calender-change-bt-up']} />
      </View>
    </View>
  );
};

export default Calender;
