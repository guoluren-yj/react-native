module.exports = {
  ignorePatterns: ['node_modules/**', 'src/.umi', 'dist/**'],
  extends: require.resolve('@umijs/max/eslint'),
  rules: {
    'import/no-commonjs': 'off',
    'react/jsx-uses-react': 'off',
    'react/react-in-jsx-scope': 'off',
    'import/first': 'off',
    eqeqeq: 'off',
    '@typescript-eslint/no-unused-expressions': 'off',
    '@typescript-eslint/no-unused-vars': 'off'
  }
};
