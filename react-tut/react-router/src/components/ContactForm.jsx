import React from 'react'

const ContactForm = () => {
    return (
        <div>
            <form>
                <input type='text' placeholder='enter your name' />
                <br />
                <input type='text' placeholder='enter your email' />
                <br />
                <textarea placeholder='message'></textarea>
                <br />
                <button type='submit'>Submit</button>
            </form>
        </div>
    )
}

export default ContactForm
