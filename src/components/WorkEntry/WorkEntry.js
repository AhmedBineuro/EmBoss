import React, { useState} from "react";
import styles from "./WorkEntry.module.css"

export default function WorkEntry({index,data,OnRemove,OnChange}){
    const [Work,SetWork]=useState(data)

    const removeHandler=()=>{
        OnRemove(index)
    }
    const changeHandler=(e)=>{
        const updated={...Work,[e.target.name]:e.target.value}
        SetWork(updated)
        OnChange(index,updated)
    }
    return <div>
        <label className={styles.Label} htmlFor="company">Title:</label>
        <input name="company" onChange={changeHandler} className={styles.Input} type="text" id="company" defaultValue={Work.company} required></input>
        <label className={styles.Label} htmlFor="position">Link:</label>
        <input name="position" onChange={changeHandler} className={styles.Input} type="text" id="position" defaultValue={Work.position} required></input>
        <label className={styles.Label} htmlFor="startDate">Start Date:</label>
        <input name="startDate" onChange={changeHandler} className={styles.Input} type="date" id="startDate" defaultValue={Work.startDate} required></input>
        <label className={styles.Label} htmlFor="endDate">End Date:</label>
        <input name="endDate" onChange={changeHandler} className={styles.Input} type="date" id="endDate" defaultValue={Work.endDate}></input>
        <button type="button" onClick={removeHandler}>Remove</button>
    </div>
}