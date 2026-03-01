"use client"
import NavigationBar from "../NavigationBar/NavigationBar";
import { useRouter } from "next/navigation";
import styles from "./Header.module.css"
import Link from "next/link"
export default function Header(){
    const router=useRouter()
    return<header className={styles.Header}>
    <Link href="/">
        <h1 className={styles.Title}>Em-Boss</h1>
    </Link>
    <NavigationBar router={router}></NavigationBar>
    </header>
}