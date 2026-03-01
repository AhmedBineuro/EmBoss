import React from "react";
import { useState } from "react";
import CertificateEntry from "../CertificateEntry/CertificateEntry";

export default function CertificateList({OnSubmit}){
    const [certList,SetList]=useState([])
    const changeHandler=(index,data)=>{
        const updated=[...certList]
        updated[index]=data
        SetList(certList)
        OnSubmit(updated)
    }
    const removeHandler=(index)=>{
        const updated=certList.filter((_,i)=>i!==index)
        SetList(updated)
        OnSubmit(updated)
    }
    const addCertificate=()=>{
        const updated=certList.concat([{id: Date.now(),CertTitle:"",CertProvider:"",CertURL:""}])
        SetList(updated)
        OnSubmit(updated)
    }
    return <div>
        {
            certList.length>0&&(
                certList.map((certificate,index)=>(
                    <CertificateEntry key={certificate.id} index={index} data={certificate} onChange={changeHandler} onRemove={removeHandler}></CertificateEntry>
                ))
            )
        }
        <button onClick={()=>{addCertificate()}}>Add New Certificate</button>
    </div>
}