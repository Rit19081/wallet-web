// constants/colors.js
const coffeeTheme = {
  primary: "#8B593E",
  background: "#FFF8F3",
  text: "#4A3428",
  border: "#E5D3B7",
  white: "#FFFFFF",
  textLight: "#9A8478",
  expense: "#E74C3C",
  income: "#2ECC71",
  card: "#FFFFFF",
  shadow: "#000000",
  gradient: "linear-gradient(135deg, #8B593E 0%, #6d4730 100%)",
  gradientLight: "linear-gradient(135deg, #8B593E20 0%, #6d473020 100%)",
};

const forestTheme = {
  primary: "#2E7D32",
  background: "#E8F5E9",
  text: "#1B5E20",
  border: "#C8E6C9",
  white: "#FFFFFF",
  textLight: "#66BB6A",
  expense: "#C62828",
  income: "#388E3C",
  card: "#FFFFFF",
  shadow: "#000000",
  gradient: "linear-gradient(135deg, #2E7D32 0%, #1B5E20 100%)",
  gradientLight: "linear-gradient(135deg, #2E7D3220 0%, #1B5E2020 100%)",
};

const purpleTheme = {
  primary: "#6A1B9A",
  background: "#F3E5F5",
  text: "#4A148C",
  border: "#D1C4E9",
  white: "#FFFFFF",
  textLight: "#BA68C8",
  expense: "#D32F2F",
  income: "#388E3C",
  card: "#FFFFFF",
  shadow: "#000000",
  gradient: "linear-gradient(135deg, #6A1B9A 0%, #4A148C 100%)",
  gradientLight: "linear-gradient(135deg, #6A1B9A20 0%, #4A148C20 100%)",
};

const oceanTheme = {
  primary: "#0277BD",
  background: "#E1F5FE",
  text: "#01579B",
  border: "#B3E5FC",
  white: "#FFFFFF",
  textLight: "#4FC3F7",
  expense: "#EF5350",
  income: "#26A69A",
  card: "#FFFFFF",
  shadow: "#000000",
  gradient: "linear-gradient(135deg, #0277BD 0%, #01579B 100%)",
  gradientLight: "linear-gradient(135deg, #0277BD20 0%, #01579B20 100%)",
};

export const THEMES = {
  coffee: coffeeTheme,
  forest: forestTheme,
  purple: purpleTheme,
  ocean: oceanTheme,
};

// 👇 change this to switch theme
export const COLORS = THEMES.coffee;
