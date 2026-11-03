
const Input = ({ style, ...props }) => {
  return (
    <input
      {...props}
      style={{
        padding: "10px",
        borderRadius: "8px",
        border: "1px solid #f5dcdc",
        outline: "none",
        ...style,
      }}
    />
  );
};

export default Input;
