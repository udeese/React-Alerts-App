import React from 'react';
import styles from './Alert.module.css';

// originally went with Green/Yellow/Red circles but they blended in too much
// wanted to do something fun
// also wanted to try to have a button to randomly show different alerts?

const Icons = {
    success: '👍🏻',
    warning: '🖐🏻',
    error: '👎🏻'
}

function Alert({ type, message, showIcon = false, darkMode = false }) {
    // dynamically assigns class, if dark mode is enabled
    // so if dark mode is true it combines styles[type]
    const alertClass = darkMode
    ? `{styles[type]} ${styles['dark' + type.charAt(0).toUpperCase() + type.slice(1)]}` // capitalizes type, appends string
    : styles[type];

    return (
        <div className={alertClass}>
            {/* and here the icon will show if = true */}
            {showIcon && <span className={styles.icon}>{Icons[type]}</span>}
            {message}
        </div>
    );
}
export default Alert;