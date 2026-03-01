import React from "react";
import { useState } from "react";
import styles from "./WorkEntryList.module.css"
import WorkEntry from "../WorkEntry/WorkEntry";

export default function WorkEntryList({OnSubmit}){
        const [WorkEntries,SetWorkEntries]=useState([])
        const changeHandler=(index,data)=>{
            const updated=[...WorkEntries]
            updated[index]=data
            SetList(WorkEntries)
            OnSubmit(updated)
        }
        const removeHandler=(index)=>{
            const updated=WorkEntries.filter((_,i)=>i!==index)
            SetWorkEntries(updated)
            OnSubmit(updated)
        }
        const addWorkEntry=()=>{
            const updated=WorkEntries.concat([{id: Date.now(),company:"",position:"",startDate:"",endDate:""}])
            SetWorkEntries(updated)
            OnSubmit(updated)
        }
        return <div>
            <button type="button" onClick={()=>{addWorkEntry()}}>Add Work Experience</button>
                {
                    WorkEntries.length>0&&(
                        WorkEntries.map((work,index)=>(
                            <WorkEntry key={work.id} index={index} data={work} OnRemove={removeHandler} OnChange={changeHandler}></WorkEntry>
                        ))
                    )
                }
        </div>
}
