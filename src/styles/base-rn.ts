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
  },
  linearGradientShadowProps: {
    colors: ['rgba(0,0,0,0.01)', 'rgba(0,0,0,0.01)'],
    locations: [0.2, 0.2],
    padding: 3
  },
  shadowOptProps: {
    width: 300,
    height: 300,
    color: colorVariable.colorBlack,
    border: 2,
    radius: 3,
    opacity: 0.2,
    x: 0,
    y: 3,
    style: { marginVertical: 5 }
  }
};
