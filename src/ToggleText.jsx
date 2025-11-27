import { useState } from "react";

export default function Toggle(){
    const[showText,setShowText] = useState(true)
return <div>
 { showText &&  <p>hello world</p>}
 <button onClick={()=>setShowText((prev)=>!prev)}>{showText ? "hide":"show"}</button>
</div>
}