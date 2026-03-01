import React from "react";
import styles from "./page.module.css"
export default function about(){
    return <div className={styles.AboutBody}>
    <h2 className={styles.SubHeading}>What is Em-boss?</h2>
    <p className={styles.Paragraph}>
        Em-boss is a developer registry used to simplify the job finding and recruiting process. Instead of hunting for jobs manually or looking through hundreds of applicaitons,
        Em-boss allows you to build a profile that will be picked during a job recruiting call that fits your qualifications and constraints.
        <br/>
    </p>
    <h3 className={styles.SubHeading}>Your profile will contain things like:</h3>
    <ul className={styles.List}>
        <li><b className={styles.BoldEm}>Personal details</b> <i>(Name, address, gender, and age)</i></li>
        <li><b className={styles.BoldEm}>Experience</b> <i>(Experience level, certificates, projects and previous jobs)</i></li>
        <li><b className={styles.BoldEm}>Work preferences</b> <i>(Having a drivers license, willingness to relocate, and job type)</i></li>
    </ul>
    <h2 className={styles.SubHeading}>How would job hunting work?</h2>
    <p className={styles.Paragraph}>
        Instead of you applying to open positions, companies would post a vacant position from their dashboard and Em-Boss would query the registry and fetch the top 20 candidates
        that fit the posting. After getting the list of most qualified candidates, it's up to the company/employer to interview and hire their most preferred candidate. As soon as a company or employer pick 
        a candidate, they are marked as employed and they will be excluded from future queries allowing other developers to be noticed for similar job positings.
    </p>
    </div>
}