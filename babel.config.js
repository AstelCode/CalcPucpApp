module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
    plugins: [
      // ... any other plugins you have ...

      // THIS MUST BE LAST:
      "react-native-reanimated/plugin",
    ],
  };
};
