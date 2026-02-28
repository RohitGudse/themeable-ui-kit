import { motion } from "framer-motion";
import { useContext } from "react";
import { ThemeContext } from "../theme/ThemeProvider";

export default function Button({ children }) {
  const { theme } = useContext(ThemeContext);

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      style={{
        background: theme.primary,
        color: "#fff",
        padding: "10px 20px",
        border: "none",
        borderRadius: 8
      }}
    >
      {children}
    </motion.button>
  );
}