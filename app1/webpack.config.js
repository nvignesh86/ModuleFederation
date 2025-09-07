const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;
const path = require("path");

module.exports = {
    devServer: {
        port: 3001,
        watchContentBase: true,
    },
    output:{
        path: path.join(__dirname, 'dist'),
        filename: 'index.bundle.js',
    },
    module: {
        rules:[
            {
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                },
            },
            {
                test: /\.css$/,
                use:['style-loader','css-loader']
            }
        ],  
    },
    plugins: [
        new ModuleFederationPlugin({
            name:'app1',
            library: { type: "var", name: "app1" },
            filename: 'remoteEntry.js',
            exposes: {
                './Header': './src/Component/Header'
            }
        }),
        new HtmlWebpackPlugin({
            template:'./public/index.html',
        })
    ],
}