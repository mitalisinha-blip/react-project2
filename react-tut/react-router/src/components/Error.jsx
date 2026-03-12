import React from 'react'
import { useNavigate, useRouteError } from 'react-router-dom'

export const Error = () => {

    const navigate = useNavigate();
    const error = useRouteError();

    return (
        <div>
            <h5>An Error Occurred</h5>
            <p>{error.message}</p>
            <button onClick={() => navigate('/')}>Go To Homepage</button>
        </div>
    )
}

// export default Error

