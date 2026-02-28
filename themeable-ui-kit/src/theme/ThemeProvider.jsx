import { createContext, useState } from "react";
import { lightTheme, darkTheme } from "./themes";

export const ThemeContext = createContext();

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(lightTheme);

  const toggleTheme = () =>
    setTheme(t => (t === lightTheme ? darkTheme : lightTheme));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div style={{ background: theme.bg, color: theme.text, minHeight:"100vh" }}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}