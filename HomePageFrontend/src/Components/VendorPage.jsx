import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../style.css';
import Navbar from './Navbar';
function VendorPage(){
    return(
        <>
        <Navbar />
        <div className='VendorPage-main'>
            <h1>This is VendorPage</h1>
        </div>
        </>
    );
}
export default VendorPage;