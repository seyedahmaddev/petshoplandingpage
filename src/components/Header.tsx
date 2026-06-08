import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <div>
            <header>
                <Link to="/">خانه</Link>
                <Link to="/about">درباره</Link>
                <Link to="/contact">تماس</Link>
            </header>
        </div>
    );
}

export default Header;
