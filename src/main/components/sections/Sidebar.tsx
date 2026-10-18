import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import '../../styles/Sidebar.css';


interface SidebarOption {
    to?: string;
    label: string;
    icon: React.ReactNode;
    subMenus?: { to: string; label: string }[];
    section?: string;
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
             section: "Inicio",
             label: "Inicio",
             icon: (
                 <img
                    src="../../assets/icon_sidebar/home.svg"
                    alt="Inicio"
                    className="sidebar-nav-icon"
                 />
             )
         },
        {
            to: "/dashboard/carta",
            section: "Dirección",
            label: "Tablero financiero",
            icon: (
                 <img
                    src="../../assets/icon_sidebar/carta.svg"
                    alt="Tablero financiero"
                    className="sidebar-nav-icon"
                 />
            )
        },
          {
            to: "/dashboard/punto-venta",
            label: "Estado de resultados",
            icon: (
                <img
                    src="../../assets/icon_sidebar/punto_venta.svg"
                    alt="Estado de resultados"
                    className="sidebar-nav-icon"
                 />
            )
        },
        {
            to: "/dashboard/pedidos",
            label: "Rentabilidad por programa",
            icon: (
               <img
                    src="../../assets/icon_sidebar/pedidos.svg"
                    alt="Rentabilidad por programa"
                    className="sidebar-nav-icon"
                 />
            )
        },
           {
            to: "/dashboard/caja",
            label: "Flujo y proyección 12 meses",
            icon: (
               <img
                    src="../../assets/icon_sidebar/caja.svg"
                    alt="Flujo y proyección 12 meses"
                    className="sidebar-nav-icon"
                 />
            )
        },
        {
            to: "/dashboard/inventario",
            section: "Operación",
            label: "Ventas y matrículas",
            icon: (
                <img
                    src="../../assets/icon_sidebar/inventario.svg"
                    alt="Ventas y matrículas"
                    className="sidebar-nav-icon"
                 />
            )
        },
                {
            to: "/dashboard/reportes",
            label: "Cobros y verificación",
            icon: (
                  <img
                    src="../../assets/icon_sidebar/reportes.svg"
                    alt="Cobros y verificación"
                    className="sidebar-nav-icon"
                 />
            )
        },
        {
            to: "/dashboard/administrar",
            label: "Costos y gastos",
            icon: (
                  <img
                    src="../../assets/icon_sidebar/administrar.svg"
                    alt="Costos y gastos"
                    className="sidebar-nav-icon"
                 />
            )
        },
                {
            to: "/dashboard/administrar",
            label: "Obligaciones y pasivos",
            icon: (
                  <img
                    src="../../assets/icon_sidebar/administrar.svg"
                    alt="Obligaciones y pasivos"
                    className="sidebar-nav-icon"
                 />
            )
        },
                {
            to: "/dashboard/administrar",
            label: "Cuenta y caja",
            icon: (
                  <img
                    src="../../assets/icon_sidebar/administrar.svg"
                    alt="Cuenta y caja"
                    className="sidebar-nav-icon"
                 />
            )
        },
        {
            to: "/dashboard/administrar",
            label: "Registro diario",
            icon: (
                  <img
                    src="../../assets/icon_sidebar/administrar.svg"
                    alt="Registro diario"
                    className="sidebar-nav-icon"
                 />
            )
        },
        {
            to: "/dashboard/administrar",
            section: "Comercial",
            label: "Reporte comercial diario",
            icon: (
                  <img
                    src="../../assets/icon_sidebar/administrar.svg"
                    alt="Reporte comercial diario"
                    className="sidebar-nav-icon"
                 />
            )
        },
        {
            to: "/dashboard/administrar",
            section: "Sistema",
            label: "Proramas educativos",
            icon: (
                  <img
                    src="../../assets/icon_sidebar/administrar.svg"
                    alt="Proramas educativos"
                    className="sidebar-nav-icon"
                 />
            )
        },
        {
            to: "/dashboard/administrar",
            label: "Parámetros y políticas",
            icon: (
                  <img
                    src="../../assets/icon_sidebar/administrar.svg"
                    alt="Parámetros y políticas"
                    className="sidebar-nav-icon"
                 />
            )
        },
        {
            to: "/dashboard/administrar",
            label: "Datos, respaldo y auditoría",
            icon: (
                  <img
                    src="../../assets/icon_sidebar/administrar.svg"
                    alt="Datos, respaldo y auditoría"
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
                        src="https://res.cloudinary.com/dvrsdqsl1/image/upload/v1792340600/Blue_Minimalist_Technology_Cube_Logo_4_zbzbes.png"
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
                        <React.Fragment key={menuId}>
                        {option.section && (
                            <li className="sidebar-nav-section">
                            <span className="sidebar-nav-section-label">
                                {option.section}
                            </span>
                            </li>
                        )}

                        <li className="sidebar-nav-item">
                            <Link
                            to={option.to!}
                            id={`menu-${menuId}`}
                            data-testid={`menu-${menuId}`}
                            className={`sidebar-nav-link ${isActive ? 'active' : ''}`}
                            title={collapsed ? option.label : undefined}
                            >
                            {option.icon}
                            <span className="sidebar-nav-text">
                                {option.label}
                            </span>
                            </Link>
                        </li>
                        </React.Fragment>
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
