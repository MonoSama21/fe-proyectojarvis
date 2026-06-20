import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import '../../styles/Sidebar.css';


interface Configuracion {
    id?: number;
    nombre?: string;
    logo_url?: string;
    descripcion?: string;
    direccion?: string; 
    telefono?: string;
}

interface SidebarOption {
    to?: string;
    label: string;
    icon: React.ReactNode;
    subMenus?: { to: string; label: string }[];
}

const Sidebar = () => {
    const [configuracion, setConfiguracion] = React.useState<Configuracion>({});
    const [submenuAbierto, setSubmenuAbierto] = React.useState<string | null>(null);

    const location = useLocation();
    const navigate = useNavigate();
    const userRol = localStorage.getItem('userRol') || '';

    const handleLogout = () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('userEmail');
        navigate('/');
    };

    const optionsSidebar: SidebarOption[] = [
        {
             to: "/dashboard/home",
             label: "Home",
             icon: (
                 <svg className="sidebar-nav-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                 </svg>
             )
         },
        {
            to: "/dashboard/sstmon-registros",
            label: "Carta",
            icon: (
                <svg className="sidebar-nav-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
            )
        },
          {
            to: "/dashboard/springpeligros-registros",
            label: "Punto de Venta",
            icon: (
                <svg className="sidebar-nav-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
            )
        },
        {
            to: "/dashboard/springpeligros-registros",
            label: "Pedidos",
            icon: (
                <svg className="sidebar-nav-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
            )
        },
           {
            to: "/dashboard/springpeligros-registros",
            label: "Caja",
            icon: (
                <svg className="sidebar-nav-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
            )
        },
        {
            to: "/dashboard/springpeligros-registros",
            label: "Inventario",
            icon: (
                <svg className="sidebar-nav-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
            )
        },
                {
            to: "/dashboard/springpeligros-registros",
            label: "Reportes",
            icon: (
                <svg className="sidebar-nav-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
            )
        },
                {
            to: "/dashboard/springpeligros-registros",
            label: "Administrar",
            icon: (
                <svg className="sidebar-nav-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
            )
        },
    ];

    const opcionesVisibles = userRol === 'Personal'
        ? optionsSidebar.filter(option => 
            option.label === 'Home' || option.label === 'Asistencia'
          )
        : optionsSidebar;
    
    
    return (
    <>
        {/* SIDEBAR DESKTOP */}
        <aside className="sidebar-desktop" id="sidebar-menu">

            {/* Header */}
            <div className="sidebar-header" data-testid="sidebar-header">
                <div className="sidebar-logo-wrapper">
                    <img
                        id="logo-institucional"
                        data-testid="institutional-logo"
                        src="https://res.cloudinary.com/dvrsdqsl1/image/upload/v1781902674/JUGUERIA_ROSITA_wok9ft.png"
                        alt="Logo"
                        className="sidebar-logo"
                    />
                </div>
            </div>

            {/* Navegación */}
            <nav className="sidebar-nav">
                <ul className="sidebar-nav-list">
                    {opcionesVisibles.map((option, index) => {
                        const menuId = option.label.toLowerCase().replace(/\s+/g, '-');
                        const isActive = option.to && location.pathname === option.to;

                        return (
                            <li key={index} className="sidebar-nav-item">
                                <Link
                                    to={option.to!}
                                    id={`menu-${menuId}`}
                                    data-testid={`menu-${menuId}`}
                                    className={`sidebar-nav-link ${isActive ? 'active' : ''}`}
                                >
                                    {option.icon}
                                    <span>{option.label}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Footer - usuario y logout */}
            <div className="sidebar-footer">
                <button
                    id="btn-cerrar-sesion"
                    data-testid="logout-button"
                    onClick={handleLogout}
                    className="sidebar-logout-btn"
                >
                    <svg className="sidebar-logout-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Cerrar Sesión
                </button>
            </div>
        </aside>

        {/* NAVIGATION BAR MÓVIL */}
        <nav className="mobile-navbar" id="mobile-navbar" data-testid="mobile-navbar">
            <div className="mobile-navbar-inner">
                {opcionesVisibles.map((option, index) => {
                    const menuId = option.label.toLowerCase().replace(/\s+/g, '-');
                    return (
                        <Link
                            key={index}
                            to={option.to!}
                            id={`mobile-menu-${menuId}`}
                            data-testid={`mobile-menu-${menuId}`}
                            className={`mobile-nav-item ${location.pathname === option.to ? 'active' : ''}`}
                        >
                            {option.icon}
                            <span>{option.label}</span>
                        </Link>
                    );
                })}
                <button
                    id="mobile-btn-cerrar-sesion"
                    data-testid="mobile-logout-button"
                    onClick={handleLogout}
                    className="mobile-logout-btn"
                >
                    <svg className="mobile-nav-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    <span>Salir</span>
                </button>
            </div>
        </nav>
    </>
    );
}

export default Sidebar;