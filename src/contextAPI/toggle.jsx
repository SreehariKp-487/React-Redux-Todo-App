import React from 'react' 
import {useContext} from 'react';
import { ThemeContext } from './themeContext';

const ToggleTheme =()=> {
    const { theme, toggle} = useContext(ThemeContext);

    return (
        <button onClick={toggle}>
            {theme === 'light' ? 'Switch to Dark Mode'  : 'Switch to Light Mode'}
        </button>
    )
}

export default ToggleTheme;