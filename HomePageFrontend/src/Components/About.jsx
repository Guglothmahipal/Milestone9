import React from 'react';
import '../style.css';
import Navbar from './Navbar';
function About(){
    return(
        <>
        <Navbar />
        <div className='about-main'>
            <h1>This is About</h1>
        </div>
        </>
    );
}
export default About;