import { colorVariable } from './variable';

export default {
  shadow: {
    /* ios 阴影 */
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    shadowColor: colorVariable.colorBlack,
    /* android 阴影 */
    elevation: 4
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
