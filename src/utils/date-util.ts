import dayjs, { Dayjs } from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';

// 导入时区数据

// 扩展 dayjs 功能
dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(customParseFormat);

/**
 * 时区管理工具类
 */
const TimezoneUtils = {
  /**
   * 获取当前时区
   */
  getCurrentTimezone(): string {
    return dayjs.tz.guess();
  },

  /**r
   * 根据当前系统时区转换为utc
   * @param date 字符串格式   YYYY-MM-DD HH:mm:ss
   */

  getUtc(date: Dayjs | string): string {
    return dayjs(date).format();
  }
};
export default TimezoneUtils;
