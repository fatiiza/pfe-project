import { useTheme } from '../context/ThemeContext';

export default function DarkModeToggle() {
    const { isDark, toggleTheme } = useTheme();

    return (
        <button
            type="button"
            className="topnav-btn"
            onClick={toggleTheme}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label="Toggle dark mode"
        >
            <i className={`bi ${isDark ? 'bi-sun-fill' : 'bi-moon-fill'}`} />
        </button>
    );
}
