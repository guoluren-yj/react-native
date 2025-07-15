import { colorVariable } from './variable';

export default {
  shadow: {
    /* 阴影相关属性 */
    shadowOffset: { width: '5px', height: '5px' },
    shadowOpacity: 0.05,
    shadowRadius: '5px',
    shadowColor: colorVariable.colorBlack,
    /* android 灰色阴影 */
    elevation: 1
  }
};
