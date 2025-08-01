/** 正整数 */
export const POSITIVE_INTEGER = /^[1-9]\d*$/;

/** 非数字 */
export const NOT_NUMBER = /[^0-9]/gi;

/** 非数字和 . */
export const NOT_NUMBER_AND_POINT = /[^0-9.]/gi;

/** 手机号 */
export const PHONE = /^(?:(?:\+|00)86)?1\d{10}$/;

/** 邮箱 */
export const EMAIL =
  /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

/** 小数 */
export const DECIMALS = /^[+-]?(\d+([.]\d*)?([eE][+-]?\d+)?|[.]\d+([eE][+-]?\d+)?)$/;

/** 金额 */
export const MONEY = /^-?\d{1,3}(,\d{3})*(\.\d{1,2})?$/;

/** 校验器-金额 */
export const validatorMoney = (tip = '请输入的数字，最多小数点后两位') => {
  return (rule: any, value: any) => {
    if (!value) {
      return Promise.resolve();
    }
    if (!MONEY.test(value)) {
      return Promise.reject(tip);
    } else {
      return Promise.resolve();
    }
  };
};

/** 校验器-手机号 */
export const validatorPhone = (tip = '请输入正确的手机号') => {
  return (rule: any, value: any) => {
    if (!value) {
      return Promise.resolve();
    }
    if (!PHONE.test(value)) {
      return Promise.reject(tip);
    } else {
      return Promise.resolve();
    }
  };
};

/** 校验器-邮箱 */
export const validatorEmail = (tip = '请输入正确的邮箱') => {
  return (rule: any, value: any) => {
    if (!value) {
      return Promise.resolve();
    }
    if (!EMAIL.test(value)) {
      return Promise.reject(tip);
    } else {
      return Promise.resolve();
    }
  };
};

/** 校验器-字符串位数 */
export const validatorStringMinMax = (min = 0, max = 0, tip = '') => {
  return (rule: any, value: any) => {
    if ((min !== 0 && value?.length < min) || (max !== 0 && value?.length > max)) {
      return Promise.reject(tip || `长度需在${min}-${max}字`);
    } else {
      return Promise.resolve();
    }
  };
};
