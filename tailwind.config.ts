import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      // 단색 토큰(텍스트 등)
      colors: {
        "primary-color": "#FFFFFF",
        "secondary-text": "#C5C5C5",
      },

      // 그라데이션 단축 클래스
      backgroundImage: {
        "primary-gradient": "linear-gradient(90deg, #FF8660 0%, #9A33FF 100%)",
        "orange-gradient": "linear-gradient(90deg, #FF8660 0%, #D5491D 100%)",
        "blue-gradient": "linear-gradient(90deg, #5BADFF 0%, #1373D1 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
