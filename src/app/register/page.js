"use client"
import React from "react";
import { useState, useRef } from "react";
import style from "./page.module.css"
import AddressInput from "@/components/AddressInput/AddressInput";
import CertificateList from "@/components/CertificateList/CertificateList";
import ProjectEntryList from "@/components/ProjectEntryList/ProjectEntryList";
import WorkEntryList from "@/components/WorkEntryList/WorkEntryList";
export default  function Register(){
    const today = new Date().toISOString().split("T")[0]
    const [info,SetInfo]=useState({})
    const [Address,SetAddress]=useState({})
    const [Certificates,SetCertificates]=useState([])
    const [Projects,SetProjects]=useState([])
    const [Work,SetWork]=useState([])
    useRef
    const SubmitUserData=()=>{

    }
    return <form onSubmit={SubmitUserData} className={style.Form}>
        <h1 className={style.Title}>Register new account</h1>
        <div className={style.InputForm}>
            <h2 className={style.Title}>Personal Information</h2>
            <label htmlFor="fName">* First Name:</label>
            <input name="firstName" type="text" id="fName" required></input>
            <label htmlFor="lName">* Last Name:</label>
            <input name="lastName" type="text" id="lName" required></input>
            <label htmlFor="prefName">Preferred Name:</label>
            <input name="preferredName" type="text" id="prefName"></input>
            <label htmlFor="DOB">* Date of birth:</label>
            <input name="dob" type="date" id="DOB" max={today} required></input>
            <label htmlFor="gender">* Gender:</label>
            <select name="gender" id="gender" required>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="N/A">Prefer not to say</option>
            </select>
            <AddressInput onSubmit={SetAddress}></AddressInput>
            <h2 className={style.Title}>Experience</h2>
            <label htmlFor="ExpLevel">* Experience level:</label>
            <select name="explvl" id="ExpLevel" required>
                <option value="Junior">Junior</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Senior">Senior</option>
            </select>
            <h3 className={style.Title}>Certificates</h3>
            <CertificateList OnSubmit={SetCertificates}></CertificateList>
            <h3 className={style.Title}>Projects</h3>
            <ProjectEntryList OnSubmit={SetProjects}></ProjectEntryList>
            <h3 className={style.Title}>Work History</h3>
            <WorkEntryList OnSubmit={SetWork}></WorkEntryList>
            <label htmlFor="reloc">* Willing to relocate?:</label>
            <select name="relocate" id="reloc" required>
                <option value="No">No</option>
                <option value="Yes">Yes</option>
            </select>
            <br/>
            <label htmlFor="driver">* Have Drivers License?:</label>
            <select name="license" id="driver" required>
                <option value="No">No</option>
                <option value="Yes">Yes</option>
            </select>

            <button type="submit">Submit</button>
        </div>
    </form>
}