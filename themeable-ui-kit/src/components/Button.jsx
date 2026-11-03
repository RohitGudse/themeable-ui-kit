import React, { useContext } from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { ThemeContext } from "../theme/ThemeProvider";

const Button = ({
  children,
  type = "button",
  onClick,
  disabled = false,
  width = "auto",
  height = "50px",
  fontSize = "16px",
  borderRadius = "8px",
  margin = "10px 0",
  padding = "12px 24px",
}) => {
  // Get current theme from ThemeContext
  const { theme } = useContext(ThemeContext);

  // Dynamic button styles
  const buttonStyle = {
    backgroundColor: disabled ? "#9ca3af" : theme.primary,
    color: "#ffffff",
    border: "none",
    borderRadius: borderRadius,
    padding: padding,
    width: width,
    height: height,
    margin: margin,
    fontSize: fontSize,
    fontWeight: "600",
    cursor: disabled ? "not-allowed" : "pointer",
    outline: "none",
    transition: "all 0.3s ease",
    boxShadow: disabled
      ? "none"
      : "0 5px 15px rgba(0,0,0,0.15)",
    display: "inline-flex",
    justifyContent: "center",
    alignItems: "center",
    letterSpacing: "0.5px",
  };

  // Click Handler
  const handleClick = (event) => {
    if (disabled) return;

    if (onClick) {
      onClick(event);
    }
  };

  return (
    <motion.button
      type={type}
      style={buttonStyle}
      onClick={handleClick}
      disabled={disabled}
      whileHover={
        !disabled
          ? {
              scale: 1.05,
              y: -2,
              transition: {
                duration: 0.2,
              },
            }
          : {}
      }
      whileTap={
        !disabled
          ? {
              scale: 0.95,
            }
          : {}
      }
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.4,
      }}
    >
      {children}
    </motion.button>
  );
};

Button.propTypes = {
  children: PropTypes.node.isRequired,
  type: PropTypes.oneOf(["button", "submit", "reset"]),
  onClick: PropTypes.func,
  disabled: PropTypes.bool,
  width: PropTypes.string,
  height: PropTypes.string,
  fontSize: PropTypes.string,
  borderRadius: PropTypes.string,
  margin: PropTypes.string,
  padding: PropTypes.string,
};

export default Button;