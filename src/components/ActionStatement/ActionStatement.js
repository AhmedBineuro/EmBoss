import React from "react";
export default function ActionStatement({index,OnRemove,text,styles}){
    const removeHandler=()=>{
        OnRemove(index)
    }
    return<div>
        <em className={styles.Statement}>{text}</em>
        <button type="button" onClick={()=>{removeHandler()}}>X</button>
    </div>
}