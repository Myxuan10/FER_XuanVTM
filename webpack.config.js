const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin"); // Khai báo plugin

module.exports = {
  entry: "./src/index.js", // File đầu vào [cite: 68]
  output: {
    path: path.join(__dirname, "/dist"), // Thư mục chứa file sau khi build
    filename: "index-bundle.js", // Tên file sau khi gộp code
  },
  module: {
    rules: [
      {
        test: /\.js$/, // Tìm các file đuôi .js
        exclude: /node_modules/, // Bỏ qua thư mục node_modules
        use: ["babel-loader"], // Dùng babel-loader để dịch code
      },
      {
        test: /\.css$/, // Tìm các file đuôi .css
        use: ["style-loader", "css-loader"], // Dùng bộ đôi loader xử lý CSS
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./src/index.html", // Chỉ định file html gốc làm khuôn mẫu
    }),
  ],
};
