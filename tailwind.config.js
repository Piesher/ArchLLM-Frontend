/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        archGold: '#D4AF37', 
        archGoldMuted: '#B89053',
        archPanel: 'rgba(255, 255, 255, 0.85)', // 修改为浅色半透明面板
      },
      backgroundImage: {
        'arch-bg': "url('/src/assets/bg_image.jpg')",
      },
      // 增加全局字体设定
      fontFamily: {
        // 主体无衬线字体，优先使用阿里巴巴普惠体，英文使用微软雅黑，后备系统默认黑体
        sans: ['"Alibaba PuHuiTi"', '"Microsoft YaHei"', '"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
        // 专门为大标题设置的粗黑字体，可根据你电脑上实际安装的粗体名称调整，比如 'Impact', 'Arial Black', 或专门引用的粗体资源
        title: ['"Alibaba PuHuiTi"', '"Microsoft YaHei UI"', '"Arial Black"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}