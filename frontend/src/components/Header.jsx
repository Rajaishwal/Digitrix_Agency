import React from 'react';
import QuoteButton from './QuoteButton';

const Header = () => (
    <header className="header">
        <div className="logo">Digitrix.agency</div>
        <nav className="nav">
            <a href="#">Demos</a>
            <a href="#">Pages</a>
            <a href="#">Support</a>
            <a href="#">Contact</a>
        </nav>
        <QuoteButton />
    </header>
);

export default Header;