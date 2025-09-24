import { useAppDispatch, useAppSelector } from "../hooks/useCustomeRedux";
import { toggleViewMode } from "../slices/viewModeSlice";

export default function DataDisplay() {
    const { currentView } = useAppSelector((state) => state.viewMode);
    const dispatch = useAppDispatch();

    const handleToggleView = () => {
        dispatch(toggleViewMode());
    };

    const items = [1, 2, 3, 4];

    const itemStyle = {
        backgroundColor: '#e53e3e',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '24px',
        fontWeight: 'bold',
        border: 'none'
    };

    const gridStyle = {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 150px)',
        gap: '20px',
        justifyContent: 'center',
        marginTop: '20px'
    };

    const listStyle = {
        display: 'flex',
        flexDirection: 'column' as const,
        alignItems: 'center',
        gap: '20px',
        marginTop: '20px'
    };

    const renderItem = (item: number) => (
        <div
            key={item}
            style={{
                ...itemStyle,
                width: currentView === 'grid' ? '150px' : '400px',
                height: currentView === 'grid' ? '80px' : '80px'
            }}
        >
            {item}
        </div>
    );

    return (
        <div style={{ textAlign: 'center', padding: '20px' }}>
            {/* Toggle Button */}
            <button
                onClick={handleToggleView}
                style={{
                    padding: '8px 16px',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                    backgroundColor: 'white',
                    cursor: 'pointer',
                    fontSize: '14px'
                }}
            >
                {currentView === 'grid' ? 'List mode' : 'Grid mode'}
            </button>

            {/* Items Display */}
            <div style={currentView === 'grid' ? gridStyle : listStyle}>
                {items.map(item => renderItem(item))}
            </div>

            {/* Caption */}
            <p style={{ marginTop: '30px', fontStyle: 'italic', color: '#666' }}>

            </p>
        </div>
    );
}