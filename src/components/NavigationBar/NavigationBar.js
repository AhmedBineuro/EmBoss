"use client"
import React from "react"
import { useState, useEffect } from "react"
import NavigationButton from "../NavigationButton/NavigationButton"
import styles from "./NavigationBar.module.css"

export default function NavigationBar({router}){

    return <span className={styles.NavigationBar}>
        <NavigationButton router={router} text={"About"} destination={"/about"}></NavigationButton>
        <NavigationButton router={router} text={"Login"} destination={"/login"}></NavigationButton>
        <NavigationButton router={router} text={"Register"} destination={"/register"}></NavigationButton>
    </span>
}