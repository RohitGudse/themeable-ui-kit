
import React, { useState } from "react";

const Switch = () => {
  const [isActive, setIsActive] = useState(false);

  const toggleSwitch = () => {
    setIsActive((previousState) => !previousState);
  };

  return (
    <button
      type="button"
      onClick={toggleSwitch}
      role="switch"
      aria-checked={isActive}
      aria-label="Toggle switch"
      style={{
        width: "52px",
        height: "28px",
        padding: "3px",
        border: "none",
        borderRadius: "30px",
        backgroundColor: isActive ? "#22c55e" : "#9ca3af",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: isActive ? "flex-end" : "flex-start",
        transition: "background-color 0.3s ease"
      }}
    >
      <span
        style={{
          width: "22px",
          height: "22px",
          borderRadius: "50%",
          backgroundColor: "#ffffff",
          transition: "all 0.3s ease"
        }}
      />
    </button>
  );
};

export default Switch;
