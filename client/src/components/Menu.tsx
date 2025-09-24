import { useAppDispatch, useAppSelector } from "../hooks/useCustomeRedux";
import { toggleMenu, setActiveItem } from "../slices/menuSlice";
import {
    DashboardOutlined,
    UserOutlined,
    DollarCircleOutlined,
    LineChartOutlined,
    FileOutlined,

} from '@ant-design/icons'
interface MenuItem {
    key: string;
    icon: string;
    label: string;
}

export default function Menu() {
    const { isCollapsed, activeItem } = useAppSelector((state) => state.menu);
    const { isDark } = useAppSelector((state) => state.theme);
    const dispatch = useAppDispatch();

    const menuItems: MenuItem[] = [
        {
            key: 'dashboard',
            icon: '<DashboardOutlined />',
            label: 'Bảng điều khiển'
        },
        {
            key: 'account',
            icon: '<UserOutlined />',
            label: 'Tài khoản'
        },
        {
            key: 'assets',
            icon: '<DollarOutlined />',
            label: 'Tài sản'
        },
        {
            key: 'statistics',
            icon: '<LineChartOutlined />',
            label: 'Thống kê'
        },
        {
            key: '<FileAddOutlined />',
            icon: '<IoIosDocument />',
            label: 'Tài liệu'
        }
    ];

    const handleToggleMenu = () => {
        dispatch(toggleMenu());
    };

    const handleItemClick = (key: string) => {
        dispatch(setActiveItem(key));
    };

    const isExpanded = !isCollapsed;

    const menuStyle = {
        width: isExpanded ? '280px' : '60px',
        height: '100vh',
        backgroundColor: isDark ? '#1f2937' : '#1e293b',
        color: 'white',
        transition: 'width 0.3s ease',
        display: 'flex',
        flexDirection: 'column' as const,
        position: 'fixed' as const,
        left: 0,
        top: 0,
        zIndex: 1000,
        boxShadow: '2px 0 8px rgba(0,0,0,0.1)'
    };

    const itemStyle = {
        display: 'flex',
        alignItems: 'center',
        padding: '16px 20px',
        cursor: 'pointer',
        transition: 'background-color 0.2s ease',
        borderLeft: '3px solid transparent'
    };

    const activeItemStyle = {
        ...itemStyle,
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderLeft: '3px solid #3b82f6'
    };

    const iconStyle = {
        fontSize: '20px',
        minWidth: '20px',
        display: 'flex',
        justifyContent: 'center'
    };

    const labelStyle = {
        marginLeft: '16px',
        fontSize: '14px',
        fontWeight: '500',
        opacity: isExpanded ? 1 : 0,
        transition: 'opacity 0.3s ease',
        whiteSpace: 'nowrap' as const,
        overflow: 'hidden'
    };

    const toggleButtonStyle = {
        position: 'absolute' as const,
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        border: 'none',
        backgroundColor: '#3b82f6',
        color: 'white',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '16px',
        transition: 'all 0.2s ease',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
    };

    return (
        <div style={menuStyle}>
            {/* Logo/Header Area */}
            <div style={{
                padding: '20px',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                textAlign: 'center',
                marginBottom: '10px'
            }}>
                {isExpanded ? (
                    <div style={{ fontSize: '18px', fontWeight: 'bold' }}>
                        📱 Admin Panel
                    </div>
                ) : (
                    <div style={{ fontSize: '24px' }}>
                        📱
                    </div>
                )}
            </div>

            {/* Menu Items */}
            <div style={{ flex: 1, overflowY: 'auto' }}>
                {menuItems.map((item) => (
                    <div
                        key={item.key}
                        style={item.key === activeItem ? activeItemStyle : itemStyle}
                        onClick={() => handleItemClick(item.key)}
                        onMouseEnter={(e) => {
                            if (item.key !== activeItem) {
                                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (item.key !== activeItem) {
                                e.currentTarget.style.backgroundColor = 'transparent';
                            }
                        }}
                        title={!isExpanded ? item.label : ''}
                    >
                        <span style={iconStyle}>
                            {item.icon}
                        </span>
                        <span style={labelStyle}>
                            {item.label}
                        </span>
                    </div>
                ))}
            </div>

            {/* Toggle Button */}
            <button
                onClick={handleToggleMenu}
                style={toggleButtonStyle}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateX(-50%) scale(1.1)';
                    e.currentTarget.style.backgroundColor = '#2563eb';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateX(-50%) scale(1)';
                    e.currentTarget.style.backgroundColor = '#3b82f6';
                }}
            >
                {isExpanded ? '◀' : '▶'}
            </button>
        </div>
    );
}