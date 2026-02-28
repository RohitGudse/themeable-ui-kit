import { useState } from "react";

export default function Switch(){
 const [on,setOn]=useState(false);
 return <div onClick={()=>setOn(!on)}
 style={{
  width:50,height:25,borderRadius:20,
  background:on?"limegreen":"gray",
  cursor:"pointer"
 }}/>
}