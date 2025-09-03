import React, { useState } from 'react';
import Alert from './components/Alert';
import styles from './App.module.css';

function App() {
  {/* state to show the emojis for the alerts */}
  const [showIcon, setShowIcon] = useState(true);
  {/* state for dark mode, i felt the app needed some more umph! and i wanted to try it out
    so i have my own sample code for future projects */}
  const [darkMode, setDarkMode] = useState(false);

  const toggleIcons = () => {
    setShowIcon(prev => !prev);
  };

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  }

  return (
    // applies conditional class based on darkMode state
    <div className={`${styles.container} ${darkMode ? styles.dark : styles.light}`}>
      <h1 className={styles.heading}>Dynamic Alert Message</h1>

    <button onClick={toggleIcons} className={styles.button}>
      {showIcon ? 'Hide Icons' : 'Show icons'}
    </button>

    <button onClick={toggleDarkMode} className={styles.modeButton}>
      {darkMode ? '☀️' : '🌙'}
    </button>
    {/* shows 3 versions of alert with different props */}
      <div className={styles.alerts}>
        <Alert type="success" message="File uploaded successfully!" showIcon={showIcon} darkMode={darkMode} />
        <Alert type="warning" message="Your subscription is about to expire." showIcon={showIcon} darkMode={darkMode} />
        <Alert type="error" message="Something went wrong. Try again." showIcon={showIcon} darkMode={darkMode} />
      </div>
    </div>
  );
}
export default App
