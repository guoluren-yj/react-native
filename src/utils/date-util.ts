import dayjs, { Dayjs } from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';

// // 扩展 dayjs 功能
dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(customParseFormat);

const DATE_TIME_FORMAT = 'YYYY-MM-DD HH:mm:ss';
const DATE_FORMAT = 'YYYY-MM-DD';

/** 是否是有效时间格式 */
const isValidDate = (date?: any) => {
  if (!date) {
    return false;
  }
  if (!dayjs(date).isValid()) {
    return false;
  }
  return true;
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
/**
 *
 *
 * @param {dayjs.ConfigType} [date]
 * @param {*} [format=DATE_FORMAT]
 * @return {*}  {string}
 */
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
