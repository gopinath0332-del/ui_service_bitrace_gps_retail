const merge = require("webpack-merge");
const common = require("./webpack.common");
const UglifyJSPlugin = require('uglifyjs-webpack-plugin');
const webpack = require("webpack");
const path = require("path");

module.exports = merge(common, {
  output: {
    publicPath: "./dist/",
    filename: "[name].[chunkhash].js"
  },
  plugins: [new UglifyJSPlugin(),
  new webpack.DefinePlugin({
    'process.env': {
      'NODE_ENV': JSON.stringify('production')
    }
  })]
});
