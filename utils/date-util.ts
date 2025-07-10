import dayjs, { Dayjs } from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import customParseFormat from "dayjs/plugin/customParseFormat";
// 导入时区数据

// 扩展 dayjs 功能
dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(customParseFormat);

// 默认时区设置为上海
dayjs.tz.setDefault("Asia/Shanghai");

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

  getUtcTimezone(date: Dayjs | string): Dayjs {
    return dayjs(date).utc();
  },
};
// 获取当前时区
const currentTz = TimezoneUtils.getCurrentTimezone();
console.log("Current timezone:", currentTz);

// 当前 UTC 时间
const nowUTC = "2022-8-1 10:30:40";
// console.log(dayjs(nowUTC).format())
// console.log(dayjs(nowUTC).utc().format())
// console.log(TimezoneUtils.getUtcTimezone(nowUTC).format());
export default TimezoneUtils;
