module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      function () {
        return {
          visitor: {
            JSXAttribute(path) {
              if (
                path.node.name &&
                (path.node.name.name === '__self' ||
                  path.node.name.name === '__source')
              ) {
                path.remove();
              }
            },
          },
        };
      },
    ],
  };
};
