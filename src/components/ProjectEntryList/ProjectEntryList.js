import React from "react";
import { useState } from "react";
import ProjectEntry from "../ProjectEntry/ProjectEntry";

export default function ProjectEntryList({OnSubmit}){
    const [Projects,SetProjects]=useState([])
    const changeHandler=(index,data)=>{
        const updated=[...Projects]
        updated[index]=data
        SetList(Projects)
        OnSubmit(updated)
    }
    const removeHandler=(index)=>{
        const updated=Projects.filter((_,i)=>i!==index)
        SetProjects(updated)
        OnSubmit(updated)
    }
    const addProjectEntry=()=>{
        const updated=Projects.concat([{id: Date.now(),title:"",link:"",statements:[],tags:[]}])
        SetProjects(updated)
        OnSubmit(updated)
    }
    return <div>
        <button type="button" onClick={()=>{addProjectEntry()}}>Add Project</button>
        {
            Projects.length>0&&(
                Projects.map((project,index)=>(
                    <ProjectEntry key={project.id} index={index} data={project} OnRemove={removeHandler} OnChange={changeHandler}></ProjectEntry>
                ))
            )
        }
    </div>
}