// babel-preset-taro 更多选项和默认值：
// https://github.com/NervJS/taro/blob/next/packages/babel-preset-taro/README.md
module.exports = {
  presets: [
    [
      'taro',
      {
        framework: 'react',
        ts: true,
        compiler: 'webpack5'
      }
    ]
  ],
  plugins: [
    ['import', { libraryName: '@ant-design/react-native' }] // 与 Web 平台的区别是不需要设置 style
  ]
};
