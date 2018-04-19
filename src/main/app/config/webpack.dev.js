const merge = require("webpack-merge");
const common = require("./webpack.common");
const webpack = require("webpack");
const WriteFilePlugin = require('write-file-webpack-plugin');
const path = require("path");
module.exports = merge(common,{
   devServer: {
      contentBase: path.resolve(__dirname, "../../webapp/"),
      hot: true,
      port: 9090,
      historyApiFallback: true,
   },
   output:{
    filename: "[name].build.js"
   },
   plugins: [
      new webpack.NamedModulesPlugin(),
      new webpack.HotModuleReplacementPlugin(),
      new WriteFilePlugin()
   ]
})
