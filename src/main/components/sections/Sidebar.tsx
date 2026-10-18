import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import '../../styles/Sidebar.css';


interface SidebarOption {
    to?: string;
    label: string;
    icon: React.ReactNode;
    subMenus?: { to: string; label: string }[];
}

const Sidebar = () => {
    const [collapsed, setCollapsed] = useState(() => {
        return localStorage.getItem('sidebarCollapsed') === 'true';
    });

    const location = useLocation();
    const navigate = useNavigate();
    const userRol = localStorage.getItem('userRol') || '';

    const handleLogout = () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('userEmail');
        navigate('/');
    };

    useEffect(() => {
        document.body.classList.toggle('sidebar-collapsed', collapsed);
        localStorage.setItem('sidebarCollapsed', String(collapsed));
    }, [collapsed]);

    const optionsSidebar: SidebarOption[] = [
        {
             to: "/dashboard/home",
             label: "Home",
             icon: (
                 <img
                    src="../../assets/icon_sidebar/home.svg"
                    alt="Home"
                    className="sidebar-nav-icon"
                 />
             )
         },
        {
            to: "/dashboard/carta",
            label: "Carta",
            icon: (
                 <img
                    src="../../assets/icon_sidebar/carta.svg"
                    alt="Carta"
                    className="sidebar-nav-icon"
                 />
            )
        },
          {
            to: "/dashboard/punto-venta",
            label: "Punto de Venta",
            icon: (
                <img
                    src="../../assets/icon_sidebar/punto_venta.svg"
                    alt="Punto de Venta"
                    className="sidebar-nav-icon"
                 />
            )
        },
        {
            to: "/dashboard/pedidos",
            label: "Pedidos",
            icon: (
               <img
                    src="../../assets/icon_sidebar/pedidos.svg"
                    alt="Pedidos"
                    className="sidebar-nav-icon"
                 />
            )
        },
           {
            to: "/dashboard/caja",
            label: "Caja",
            icon: (
               <img
                    src="../../assets/icon_sidebar/caja.svg"
                    alt="Caja"
                    className="sidebar-nav-icon"
                 />
            )
        },
        {
            to: "/dashboard/inventario",
            label: "Inventario",
            icon: (
                <img
                    src="../../assets/icon_sidebar/inventario.svg"
                    alt="Inventario"
                    className="sidebar-nav-icon"
                 />
            )
        },
                {
            to: "/dashboard/reportes",
            label: "Reportes",
            icon: (
                  <img
                    src="../../assets/icon_sidebar/reportes.svg"
                    alt="Reportes"
                    className="sidebar-nav-icon"
                 />
            )
        },
                {
            to: "/dashboard/administrar",
            label: "Administrar",
            icon: (
                  <img
                    src="../../assets/icon_sidebar/administrar.svg"
                    alt="Administrar"
                    className="sidebar-nav-icon"
                 />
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
        <aside className={`sidebar-desktop ${collapsed ? 'collapsed' : ''}`} id="sidebar-menu">

            {/* Header */}
            <div className="sidebar-header" data-testid="sidebar-header">
                <button
                    type="button"
                    className="sidebar-toggle"
                    onClick={() => setCollapsed((value) => !value)}
                    aria-label={collapsed ? 'Expandir sidebar' : 'Colapsar sidebar'}
                    title={collapsed ? 'Expandir sidebar' : 'Colapsar sidebar'}
                    aria-expanded={!collapsed}
                >
                    <img
                        src={collapsed ? "../../assets/icon_sidebar/derecha-flecha.svg" : "../../assets/icon_sidebar/izquierda-flecha.svg"}
                        alt=""
                    />
                </button>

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
                                    <span className="sidebar-nav-text">{option.label}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Footer - usuario y logout 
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
            */}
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
