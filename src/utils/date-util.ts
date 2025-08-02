import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';

export const DATE_TIME_MINUTE_FORMAT = 'YYYY-MM-DD HH:mm';
export const DATE_TIME_FORMAT = 'YYYY-MM-DD HH:mm:ss';
export const DATE_FORMAT = 'YYYY-MM-DD';
export const TIME_FORMAT = 'HH:mm';

/** 用户当前时区 */
let currentTimezone = '';

/** 初始化时间工具 */
export const initDateUtil = () => {
  dayjs.extend(utc);
  dayjs.extend(timezone);
  dayjs.extend(customParseFormat);
};

/** 获取用户当前时区 */
export const getCurrentTimezone = () => {
  if (currentTimezone) {
    return currentTimezone;
  } else {
    return dayjs.tz.guess() ?? '';
  }
};

/** 是否是有效时间格式 */
export const isValidDate = (date?: any) => {
  if (!date) {
    return false;
  }
  if (!dayjs(date).isValid()) {
    return false;
  }
  return true;
};

/** 格式化为分钟 */
export const formatToMinute = (date?: dayjs.ConfigType, format = DATE_TIME_MINUTE_FORMAT): string => {
  if (!isValidDate(date)) {
    return '';
  }
  return dayjs(date).format(format);
};

/** 格式化为日期+时间格式 */
export const formatToDateTime = (date?: dayjs.ConfigType, format = DATE_TIME_FORMAT): string => {
  if (!isValidDate(date)) {
    return '';
  }
  return dayjs(date).format(format);
};

/** 格式化为日期格式 */
export const formatToDate = (date?: dayjs.ConfigType, format = DATE_FORMAT): string => {
  if (!isValidDate(date)) {
    return '';
  }
  return dayjs(date).format(format);
};

/** 格式化为开始或结束时间 */
export const formatToStartOrEnd = (date: dayjs.ConfigType, formatType: 'startOf' | 'endOf'): string => {
  if (!isValidDate(date)) {
    return '';
  }
  return dayjs(date)[formatType]('day').format(DATE_TIME_FORMAT);
};

/** 校验此刻是否超过传入时间 */
export const isTimeLimit = (date?: dayjs.ConfigType) => {
  if (!isValidDate(date)) {
    return 'invalid';
  }
  return dayjs().isAfter(dayjs(date));
};

/** 获取此刻当地时间 */
export const getLocalTime = () => {
  return dayjs().format();
};

/** 获取此刻UTC时间 */
export const getUtcTime = () => {
  return dayjs.utc().format();
};

/** 获取此刻Date时间 */
export const getDateTiem = (date?: any) => {
  return dayjs(date).toDate();
};

/** 本地时间转换为UTC时间 */
export const currentDateToUTC = (localTime: any, format = DATE_TIME_FORMAT) => {
  return dayjs(localTime, format).utc().format();
};

/** 检查开始时间是否超过结束时间 */
export const isStartTimeLimitEndTime = (startDate: dayjs.ConfigType, endDate: dayjs.ConfigType) => {
  if (!isValidDate(startDate) || !isValidDate(endDate)) {
    return 'invalid';
  }
  return dayjs(startDate).isAfter(dayjs(endDate));
};
