import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, Dumbbell, History, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';
import './Layout.css';

export default function Layout() {
    const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

    const navItems = [
        { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', end: true },
        { path: '/dashboard/log', icon: Dumbbell, label: 'Log Workout' },
        { path: '/dashboard/history', icon: History, label: 'History' },
    ];

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    return (
        <div className="layout-container">
            {/* Sidebar - Desktop */}
            <aside className="sidebar glass-panel relative">
                <h1 className="brand-title">
                    GymLog
                </h1>
                <nav className="nav-menu">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.end}
                            className={({ isActive }) =>
                                `nav-item ${isActive ? 'active' : ''}`
                            }
                        >
                            <item.icon size={20} />
                            <span className="nav-label">{item.label}</span>
                        </NavLink>
                    ))}
                </nav>

            </aside>

            {/* Main Content Area */}
            <main className="main-content relative">
                {/* Desktop Theme Toggle (Top Right) */}
                <button
                    onClick={toggleTheme}
                    className="show-on-desktop absolute bottom-4 right-4 z-50 p-3 rounded-50 glass-panel hover:bg-white/10 transition-colors"
                >
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                <div className="content-wrapper">
                    <Outlet />
                </div>
            </main>

            {/* Bottom Nav - Mobile */}
            <nav className="mobile-nav glass-panel">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.end}
                        className={({ isActive }) =>
                            `mobile-nav-item ${isActive ? 'active' : ''}`
                        }
                    >
                        <item.icon size={24} />
                        <span className="nav-label">{item.label}</span>
                    </NavLink>
                ))}

                {/* Mobile Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    className="mobile-nav-item"
                >
                    {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
                    <span className="nav-label">{theme === 'dark' ? 'Light' : 'Dark'}</span>
                </button>
            </nav>
        </div>
    );
}
