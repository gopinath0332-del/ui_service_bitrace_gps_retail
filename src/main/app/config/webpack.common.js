const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const CleanWebpackPlugin = require('clean-webpack-plugin');
const ExtractTextPlugin = require("extract-text-webpack-plugin");
const webpack = require('webpack');
module.exports = {
  entry: {
    app: "./src/index.js",
    vendor: ['react', 'material-ui']
  },
  output: {
    // filename: "[name].build.js",
    path: path.resolve(__dirname, "../../webapp/dist"),
  },
  plugins: [
    new CleanWebpackPlugin(['dist', 'index.html'], {
      root: path.resolve(__dirname, "../../webapp/"),
      verbose: true,
      dry: false
    }),
    new webpack.HashedModuleIdsPlugin(),
    new webpack.optimize.CommonsChunkPlugin({
      name: 'vendor'
    }),
    new webpack.optimize.CommonsChunkPlugin({
      name: "common"
    }),
    new ExtractTextPlugin("app.css", { allChunks: true }),
    new HtmlWebpackPlugin({
      title: "Vehicle Management System",
      filename: "../index.html",
      template: "./config/index.html"
    })
  ],
  module: {
    rules: [{
      test: /\.js?$/,
      exclude: /(node_modules|bower_components)/,
      loader: 'babel-loader',
      query: {
        presets: ['react', 'es2015', 'stage-0', 'stage-1', "es2017"],
        plugins: [[
          "direct-import",
          [
            "material-ui",
            {
              "name": "material-ui/svg-icons",
              "indexFile": "material-ui/svg-icons/index.es"
            }
          ]
        ], 'react-html-attrs', 'transform-class-properties', 'transform-decorators-legacy', "transform-object-rest-spread"],
      }
    }, {
      test: /\.css$/,
      use: ExtractTextPlugin.extract({
        fallback: "style-loader",
        use: "css-loader"
      })
    },
    {
      test: /\.less$/,
      use: ExtractTextPlugin.extract({
        fallback: 'style-loader',
        use: 'css-loader!less-loader?localIdentName=[folder]_[path]_[name]__[local]___[hash:base64:5]',
      })
    }
    ]
  }
}
