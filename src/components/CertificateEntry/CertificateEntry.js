import React from "react";
import { useState } from "react";
import styles from "./CertificateEntry.module.css"
export default function CertificateEntry({index,data,onChange,onRemove}){

    const handleChange=(e)=>{
        onChange({
            ...data,
            [e.target.name]:e.target.value
        })
    }
    return <div className={styles.CertificateEntry}>
        <label htmlFor="Title">Title:</label>
        <input onChange={handleChange} type="text" id="CertTitle" required>{data.Title}</input>
        <label htmlFor="Provider">Provider:</label>
        <input onChange={handleChange} type="text" id="CertProvider" required>{data.Provider}</input>
        <label htmlFor="URL">URL:</label>
        <input onChange={handleChange} type="URL" id="CertURL" required>{data.URL}</input>
        <button type="button" onClick={()=>{onRemove(index)}}>Remove</button>
    </div>
}