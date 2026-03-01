import React from "react";
import { useState, useRef } from "react";
import styles from "./ProjectEntry.module.css"
import statStyle from "./ActionStatement.module.css"
import tagStyle from "./Tag.module.css"
import ActionStatement from "../ActionStatement/ActionStatement";


export default function ProjectEntry({index,data,OnRemove,OnChange}){
    const [TagList,SetTagList]=useState(data.tags)
    const [StatList,SetStatList]=useState(data.statements)
    const [info,SetInfo]=useState(data)
    const statInputRef=useRef(null)
    const tagInputRef=useRef(null)
    const titleInputRef=useRef(null)
    const linkInputRef=useRef(null)

    const statRemoveHandler=(index)=>{
        const updated=StatList.filter((_,i)=>i!==index)
        SetStatList(updated)
        const updatedInfo={...info,statements:updated}
        SetInfo(updatedInfo)
        OnChange(index,updatedInfo)
    }
    const addStatement=()=>{
        const updated=StatList.concat([{id: Date.now(),text:statInputRef.target.value}])
        SetStatList(updated)
        const updatedInfo={...info,statements:updated}
        SetInfo(updatedInfo)
        OnChange(index,updatedInfo)
    }
    const addTag=()=>{
        const updated=TagList.concat([{id: Date.now(),text:tagInputRef.target.value}])
        SetTagList(updated)
        const updatedInfo={...info,tags:updated}
        SetInfo(updatedInfo)
        OnChange(index,updatedInfo)
    }
    const tagRemoveHandler=(index)=>{
        const updated=TagList.filter((_,i)=>i!==index)
        SetTagList(updated)
        const updatedInfo={...info,tags:updated}
        SetInfo(updatedInfo)
        OnChange(index,updatedInfo)
    }
    const removeHandler=()=>{
        OnRemove(index)
    }
    const changeHandler=()=>{
        const updated={
            ...info,
            title:titleInputRef.target.value,
            link:linkInputRef.target.value,
            statements:statInputRef.target.value,
            tags:tagInputRef.target.value,
        }
        SetInfo(updated)
        OnChange(index,updated)
    }
    return <div>
    <label className={styles.Label} htmlFor="ProjTitle">Title:</label>
    <input onChange={()=>{changeHandler()}} ref={titleInputRef} className={styles.Input} type="text" id="ProjTitle" defaultValue={info.title} required></input>
    <label className={styles.Label} htmlFor="ProjLink">Link:</label>
    <input onChange={()=>{changeHandler()}} ref={linkInputRef} className={styles.Input} type="text" id="ProjLink" defaultValue={info.link} required></input>
    <span  className={styles.ActionInput}>
        <label className={styles.Label} htmlFor="ProjStat">Tag:</label>
        <input ref={statInputRef} className={styles.Input} type="text" id="ProjStat" placeholder="Developed..."></input>
        <button type="button" onClick={()=>{addStatement()}}>Add Statement</button>
        {
            StatList.length>0&&(
                StatList.map((stat,index)=>(
                    <ActionStatement key={stat.id} styles={statStyle} text={stat.text} OnRemove={statRemoveHandler}></ActionStatement>
                ))
            )
        }
    </span>
    <span  className={styles.TagInput}>
        <label className={styles.Label} htmlFor="ProjTag">Tag:</label>
        <input ref={tagInputRef} className={styles.Input} type="text" id="ProjTag" placeholder="C++"></input>
        <button type="button" onClick={()=>{addTag()}}>Add Tag</button>
                {
            TagList.length>0&&(
                TagList.map((tag,index)=>(
                    <ActionStatement key={tag.id} styles={tagStyle} text={tag.text} OnRemove={tagRemoveHandler}></ActionStatement>
                ))
            )
        }
    </span>
    <button type="button" onClick={()=>{removeHandler()}}>Remove</button>
    </div>
}