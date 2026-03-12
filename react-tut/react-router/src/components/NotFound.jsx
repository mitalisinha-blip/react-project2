import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const NotFound = () => {
    const navbar = useNavigate();
    return (
        <div>
            <h6>404 | Page not Found</h6>
            <br />
            <button onClick={() => { navbar('/') }}>go to Homepage</button>
        </div>
    )
}

export default NotFound
