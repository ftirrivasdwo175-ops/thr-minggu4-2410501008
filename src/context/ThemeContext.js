import React, { createContext, useState } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const theme = {
    isDark,
    colors: {
      background: isDark ? "#121212" : "#f5f5f5",
      card: isDark ? "#1e1e1e" : "#ffffff",
      text: isDark ? "#ffffff" : "#000000",
      subText: isDark ? "#aaaaaa" : "#666666",
      primary: "#00AA13",
    },
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
