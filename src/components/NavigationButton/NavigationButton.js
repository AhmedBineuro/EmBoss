import React from "react";
import styles from "@/components/NavigationButton/NavigationButton.module.css"
export default function NavigationButton({router,text,destination}){
    const handler=()=>{
        router.push(destination)
    }
    return <buttton className={styles.NavButton} onClick={handler}>{text}</buttton>
}