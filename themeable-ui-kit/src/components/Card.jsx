import { motion } from "framer-motion";

export default function Card({ children }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      style={{ padding:20, borderRadius:12, boxShadow:"0 5px 20px rgba(0,0,0,0.1)" }}
    >
      {children}
    </motion.div>
  );
}