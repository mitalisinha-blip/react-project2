import React, { useState } from 'react'
import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'

const JobsLayout = () => {
    // const [loading, setLoading] = useState(true);

    // useEffect(() => {

    //     setTimeout(() => {
    //         setLoading(false);
    //     }, 5000)
    // }, [])


    return (
        <div>
            {/* {loading ? "loading........" : "No data found"} */}
            <h3> Jobs Opening</h3>
            <p>Lists of current job opening in the company</p>
            <Outlet />
        </div>
    )
}

export default JobsLayout
