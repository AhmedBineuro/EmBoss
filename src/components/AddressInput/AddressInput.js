"use client"
import React from "react";
import { useState } from "react";
export default function AddressInput({OnSubmit}){
    const [AddressVal,SetAddressVal]=useState("")
    const [Suggestions,SetSuggestions]=useState([])
    const submitHandler=(e)=>{
        const form = e.target.form
        const data=new FormData(form)
        OnSubmit(form)
    }
    const changeHandler=async (e) =>{
        const value=e.target.value
        SetAddressVal(value)
        // If it's too short for autocomplete
        if(value.length<3){
            SetSuggestions([])
            return
        }
        const response=await fetch("/api/add-autocomp",{
            method:"POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify({input:value})
        })
        try{
            const suggestions= await response.json()
            SetSuggestions(suggestions)
        }catch(e){
            SetSuggestions([])
        }
    }
    const suggestionSelected=(suggestion)=>{
        SetAddressVal(suggestion)
        SetSuggestions([])
    }
    return <div>
        <label htmlFor="AddressInput">* Address:</label>
        <input type="text" onChange={changeHandler} value={AddressVal} required></input>
        {Suggestions.length>0&&(
            <ul>
                {Suggestions.map((suggestion,index)=>(
                    <li onClick={()=>{suggestionSelected(suggestion)}}>
                        {suggestion.address}
                    </li>
                ))}
            </ul>
        )}
    </div>
}