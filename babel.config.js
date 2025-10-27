module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      // This plugin fixes the "@/"" alias
      [
        "module-resolver",
        {
          root: ["."],
          alias: {
            "@": "./app",
          },
        },
      ],
      // The "expo-router/babel" line should be DELETED
    ],
  };
};