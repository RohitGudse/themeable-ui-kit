import { useState } from "react";

export default function Tabs({tabs}){
 const [i,setI]=useState(0);
 return (
  <>
   {tabs.map((t,idx)=>
     <button key={idx} onClick={()=>setI(idx)}>{t.label}</button>
   )}
   <div>{tabs[i].content}</div>
  </>
 );
}