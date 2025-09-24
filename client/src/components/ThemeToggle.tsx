import { useAppDispatch, useAppSelector } from "../hooks/useCustomeRedux";
import { toggleTheme } from "../slices/themeSlice";

export default function ThemeToggle() {
    const { isDark } = useAppSelector((state) => state.theme);
    const dispatch = useAppDispatch();

    const handleToggle = () => {
        dispatch(toggleTheme());
    };

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: '20px'
        }}>
            <button
                onClick={handleToggle}
                style={{
                    padding: '15px 30px',
                    fontSize: '18px',
                    border: 'none',
                    borderRadius: '25px',
                    cursor: 'pointer',
                    backgroundColor: isDark ? '#ffd700' : '#333',
                    color: isDark ? '#333' : '#fff',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
                }}
            >
                {isDark ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>
        </div>
    );
}