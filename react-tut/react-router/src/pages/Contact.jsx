import React from 'react'
import { useNavigate } from 'react-router-dom'

const Contact = () => {
    const navigate = useNavigate();
    return (
        <div>
            <h4>Contact Page</h4>
            <div className='contact-button'>
                <button onClick={() => navigate('info')}>Contact Info</button>
                <button onClick={() => navigate('form')}> Conatct Form</button>
            </div>

        </div>
    )
}

export default Contact
