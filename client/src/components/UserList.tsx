import { useAppDispatch, useAppSelector } from "../hooks/useCustomeRedux";
import { toggleFavorite } from "../slices/favoritesSlice";

export default function UserList() {
    const { users } = useAppSelector((state) => state.favorites);
    const dispatch = useAppDispatch();

    const handleToggleFavorite = (userId: number) => {
        dispatch(toggleFavorite(userId));
    };






    return (
        <div style={{
            maxWidth: '600px',
            margin: '0 auto',
            padding: '20px',
            backgroundColor: '#f8f9fa',
            borderRadius: '10px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
            {/* Header */}


            {/* Add New User Form */}


            {/* User List */}
            <div style={{
                backgroundColor: 'white',
                borderRadius: '8px',
                border: '1px solid #dee2e6',
                overflow: 'hidden'
            }}>
                {users.map((user, index) => (
                    <div
                        key={user.id}
                        style={{
                            padding: '16px 20px',
                            borderBottom: index < users.length - 1 ? '1px solid #f1f3f4' : 'none',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            backgroundColor: user.isFavorite ? '#fff3cd' : 'white',
                            transition: 'background-color 0.3s ease'
                        }}
                    >
                        <div>
                            <div style={{
                                fontWeight: '500',
                                color: '#333',
                                marginBottom: '4px'
                            }}>
                                UserName: {user.userName}
                            </div>
                            <div style={{
                                fontSize: '14px',
                                color: '#666',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                            }}>
                                Favorites:
                                <span
                                    onClick={() => handleToggleFavorite(user.id)}
                                    style={{
                                        cursor: 'pointer',
                                        fontSize: '18px',
                                        transition: 'transform 0.2s ease'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = 'scale(1.2)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'scale(1)';
                                    }}
                                >
                                    {user.isFavorite ? '❤️' : '🤍'}
                                </span>
                            </div>
                        </div>


                    </div>
                ))}

                {users.length === 0 && (
                    <div style={{
                        padding: '40px',
                        textAlign: 'center',
                        color: '#666',
                        fontStyle: 'italic'
                    }}>
                        Chưa có người dùng nào. Hãy thêm người dùng mới!
                    </div>
                )}
            </div>

            {/* Statistics */}

        </div>
    );
}