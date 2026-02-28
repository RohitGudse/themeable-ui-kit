import { useState } from "react";

export default function Tooltip({text,children}){
 const [show,setShow]=useState(false);
 return (
  <div onMouseEnter={()=>setShow(true)} onMouseLeave={()=>setShow(false)} style={{position:"relative"}}>
   {children}
   {show && <span style={tip}>{text}</span>}
  </div>
 );
}
const tip={position:"absolute",bottom:"120%",background:"#000",color:"#fff",padding:5,borderRadius:5}