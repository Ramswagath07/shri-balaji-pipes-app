import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Receipt, CreditCard, LogOut, Menu } from 'lucide-react';
import { useState } from 'react';

const Layout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <div className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-indigo-900 text-white transition-all duration-300 flex flex-col`}>
                <div className="p-4 flex items-center justify-between">
                    {isSidebarOpen && <h1 className="text-xl font-bold">Shri Balaji</h1>}
                    <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-1 rounded hover:bg-indigo-800">
                        <Menu size={24} />
                    </button>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <Link to="/" className="flex items-center space-x-3 p-3 rounded hover:bg-indigo-800 transition">
                        <LayoutDashboard size={20} />
                        {isSidebarOpen && <span>Dashboard</span>}
                    </Link>
                    <Link to="/transactions" className="flex items-center space-x-3 p-3 rounded hover:bg-indigo-800 transition">
                        <Receipt size={20} />
                        {isSidebarOpen && <span>Transactions</span>}
                    </Link>
                    <Link to="/expenses" className="flex items-center space-x-3 p-3 rounded hover:bg-indigo-800 transition">
                        <CreditCard size={20} />
                        {isSidebarOpen && <span>Expenses</span>}
                    </Link>
                </nav>
                <div className="p-4 border-t border-indigo-800">
                    <div className="flex items-center space-x-3 mb-4">
                        <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center">
                            {user?.username[0].toUpperCase()}
                        </div>
                        {isSidebarOpen && (
                            <div>
                                <p className="text-sm font-medium">{user?.username}</p>
                                <p className="text-xs text-indigo-300 capitalize">{user?.role}</p>
                            </div>
                        )}
                    </div>
                    <button onClick={handleLogout} className="w-full flex items-center space-x-3 p-2 rounded text-red-300 hover:bg-indigo-800 hover:text-red-200 transition">
                        <LogOut size={20} />
                        {isSidebarOpen && <span>Logout</span>}
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-auto">
                <header className="bg-white shadow-sm p-4 flex justify-between items-center">
                    <h2 className="text-xl font-semibold text-gray-800">Overview</h2>
                    <div className="text-sm text-gray-500">{new Date().toLocaleDateString()}</div>
                </header>
                <main className="p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
