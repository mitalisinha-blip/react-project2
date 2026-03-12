import React from 'react'
import { useLoaderData, useParams } from 'react-router-dom'
// import { useParams } from 'react-router-dom'

const JobsDetails = () => {

    // const { id } = useParams();
    const jobsDetailsData = useLoaderData();

    return (
        <div>
            {/* <h5>JObs Details</h5>
            <div>ID is: {id}</div> */}
            <div className='job-details'>
                <p> <b> JOb Title: </b>{jobsDetailsData.title}</p>
                <p> <b> JOb Location: </b>{jobsDetailsData.location}</p>
                <p> <b> JOb Salary: </b>{jobsDetailsData.salary}</p>
                <p> <b> JOb Description: </b> Proficient in react development and UI </p>
                <button>Apply Now</button>
            </div>
        </div>
    )
}

export default JobsDetails

export const JobsDetailsLoader = async ({ params }) => {
    const { id } = params;
    const res = await fetch("http://localhost:5000/jobs/" + id);
    if (!res.ok) {
        throw Error("Could not found the job details");
    }
    return res.json();
}
