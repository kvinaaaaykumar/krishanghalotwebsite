import React from 'react'

function NavbarNew() {
    const openNav = () => {
        document.getElementById("mySidenav").style.width = "250px";
    };

    const closeNav = () => {
        document.getElementById("mySidenav").style.width = "0";
    };
  return (
    <div>
        <div>
            <div id="mySidenav" className="sidenav bg-black text-white w-0 fixed h-full top-0 left-0 z-50 overflow-x-hidden transition-all duration-500 ease-in-out">
                <a href="javascript:void(0)" className="closebtn text-white" onClick={closeNav}>&times;</a>
                <a href="#" className="block py-2 px-4">About</a>
                <a href="#" className="block py-2 px-4">Services</a>
                <a href="#" className="block py-2 px-4">Clients</a>
                <a href="#" className="block py-2 px-4">Contact</a>
            </div>

            <div className="ml-4 mt-4">
                <h2 className="text-2xl font-bold">Animated Sidenav Example</h2>
                <p>Click on the element below to open the side navigation menu.</p>
                <span className="text-3xl cursor-pointer" onClick={openNav}>&#9776; open</span>
            </div>
        </div>

    </div>
  )
}

export default NavbarNew