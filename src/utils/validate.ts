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

/** 校验器-手机号 */
export const validatorPhone = (rule: any, value: any) => {
  if (!PHONE.test(value)) {
    return Promise.reject('请输入正确的手机号');
  } else {
    return Promise.resolve();
  }
};

/** 校验器-邮箱 */
export const validatorEmail = (rule: any, value: any) => {
  if (!EMAIL.test(value)) {
    return Promise.reject('请输入正确的邮箱');
  } else {
    return Promise.resolve();
  }
};
