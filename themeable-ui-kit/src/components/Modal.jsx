import { motion } from "framer-motion";

export default function Modal({ open, children }) {
 if(!open) return null;
 return (
  <motion.div initial={{opacity:0}} animate={{opacity:1}} style={overlay}>
   <motion.div initial={{scale:0.8}} animate={{scale:1}} style={box}>
     {children}
   </motion.div>
  </motion.div>
 );
}
const overlay={position:"fixed",inset:0,background:"#0005",display:"grid",placeItems:"center"}
const box={background:"#fff",padding:20,borderRadius:12}