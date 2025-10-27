import React from 'react';

const Header = () => {
    return (
        <header>
            <nav className="navbar">
                <div className="nav-container">
                    <h1 className="logo">SwapFaces</h1>
                    <ul className="nav-menu">
                        <li><a href="#upload">Upload</a></li>
                        <li><a href="#samples">Video Sample</a></li>
                    </ul>
                </div>
            </nav>
        </header>
    );
};

export default Header;