module.exports = {
  preset: '@react-native/jest-preset',
  moduleNameMapper: {
    '\\.(ttf)$': '<rootDir>/__mocks__/fontMock.js',
    '^react-native-keychain$': '<rootDir>/__mocks__/react-native-keychain.js',
    '^react-native-mmkv$': '<rootDir>/__mocks__/react-native-mmkv.js',
    '^@react-native-community/netinfo$': '<rootDir>/__mocks__/react-native-netinfo.js',
  },
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-navigation|@react-native-vector-icons|react-redux|@reduxjs|immer|reselect)/)',
  ],
};
