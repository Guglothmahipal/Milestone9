import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../style.css';
import Navbar from './Navbar';
function UserPage(){
    return(
        <>
        <Navbar />
        <div className='UserPage-main'>
            <h1>This is UserPage</h1>
        </div>
        </>
    );
}
export default UserPage;