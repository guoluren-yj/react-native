module.exports = {
  singleQuote: true, // 使用单引号代替双引号
  jsxSingleQuote: true, //jsx中使用单引号代替双引号
  useTabs: false, // 缩进不使用tab，使用空格
  tabWidth: 2, // 缩进字节数
  semi: true, // 句尾添加分号
  trailingComma: 'none', // 末尾不添加逗号
  bracketSpacing: true, // 在对象,数组括号与文字之间加空格
  // bracketSameLine: true, // 组件最后的尖括号不另起一行
  printWidth: 120, // 超过最大值换行
  endOfLine: 'lf', // 保持各平台换行符统一为lf
  // importOrder: [
  //   '<THIRD_PARTY_MODULES>',
  //   '^@/(utils|common|constants)/(.*)$',
  //   '^@/store/(.*)$',
  //   '^@/api/(.*)$',
  //   '/components/(.*)$',
  //   '^[./](?!.*\.(scss|sass|gif|png|jpg|jpeg|webp|svg|psd|bmp|tif)$)',
  //   '\.(gif|png|jpg|jpeg|webp|svg|psd|bmp|tif)$',
  //   '\.(scss|sass)$'
  // ],
  // importOrderSeparation: true, // 排序分组之间是否有间隔
  // importOrderSortSpecifiers: true, // 单行导入解构变量是否按字母排序
  // plugins: ['@trivago/prettier-plugin-sort-imports']
};
