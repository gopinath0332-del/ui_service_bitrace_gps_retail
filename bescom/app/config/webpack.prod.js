const merge = require("webpack-merge");
const common = require("./webpack.common");
const UglifyJSPlugin = require('uglifyjs-webpack-plugin');
const ExtractTextPlugin = require("extract-text-webpack-plugin");
const path = require("path");
const webpack = require("webpack");

module.exports = merge(common,{
   output: {
      filename: "[name].build.js",
      path: path.resolve(__dirname, "../../WebContent/resources/dist")
   },
   plugins:[new ExtractTextPlugin("app.css", { allChunks: true }),
   new UglifyJSPlugin(),
   new webpack.DefinePlugin({
      'process.env': {
        'NODE_ENV': JSON.stringify('production')
      }
    })
]
});
