// module.exports = {
//   presets: ['module:@react-native/babel-preset'],
// };

module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          '@assets': './src/assets',
          '@bottomsheets': './src/bottomsheets',
          '@components': './src/components',
          '@constants': './src/constants',
          '@helpers': './src/helpers',
          '@hooks': './src/hooks',
          '@localization': './src/localization',
          '@modals': './src/modals',
          '@navigations': './src/navigations',
          '@networks': './src/networks',
          '@screens': './src/screens',
          '@services': './src/services',
          '@stores': './src/stores',
          '@utils': './src/utils',
          '@themes':'./src/themes'
        },
      },
    ]
  ],
};
