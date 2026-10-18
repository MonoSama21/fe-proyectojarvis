import Sidebar from '../sections/Sidebar';
import Header from "../sections/Header";
import '../../styles/Modules.css';
import Footer from '../sections/Footer';
import { useState, useEffect, use } from 'react'
import Modal from '../sections/Modal';

const usuariosDemo = [
    {
        id: 1,
        usuario: 'Javier Loza',
        rol: 'Admin',
        correo: 'javierloza@gmail.com',
        estado: 'Activo',
        badge: 'module-badge-info'
    },
    {
        id: 2,
        usuario: 'Felicita Tasayco Quispe',
        rol: 'Cajero',
        correo: 'felicitatasayco@gmail.com',
        estado: 'Activo',
        badge: 'module-badge-warning'
    },
    {
        id: 3,
        usuario: 'Yrvin Pachas Saravia',
        rol: 'Admin',
        correo: 'yrvinpachas@gmail.com',
        estado: 'Activo',
        badge: 'module-badge-info'
    },
    {
        id: 4,
        usuario: 'Adriana Yataco Leandro',
        rol: 'Mozo',
        correo: 'adrianayataco@gmail.com',
        estado: 'Activo',
        badge: 'module-badge-neutral'
    },
    {
        id: 5,
        usuario: 'Mozo 2',
        rol: 'Mozo',
        correo: 'mozo2@gmail.com',
        estado: 'Inactivo',
        badge: 'module-badge-neutral'
    },  {
        id: 1,
        usuario: 'Javier Loza',
        rol: 'Admin',
        correo: 'javierloza@gmail.com',
        estado: 'Activo',
        badge: 'module-badge-info'
    },
    {
        id: 2,
        usuario: 'Felicita Tasayco Quispe',
        rol: 'Cajero',
        correo: 'felicitatasayco@gmail.com',
        estado: 'Activo',
        badge: 'module-badge-warning'
    },
    {
        id: 3,
        usuario: 'Yrvin Pachas Saravia',
        rol: 'Admin',
        correo: 'yrvinpachas@gmail.com',
        estado: 'Activo',
        badge: 'module-badge-info'
    },
    {
        id: 4,
        usuario: 'Adriana Yataco Leandro',
        rol: 'Mozo',
        correo: 'adrianayataco@gmail.com',
        estado: 'Activo',
        badge: 'module-badge-neutral'
    },
    {
        id: 5,
        usuario: 'Mozo 2',
        rol: 'Mozo',
        correo: 'mozo2@gmail.com',
        estado: 'Inactivo',
        badge: 'module-badge-neutral'
    },
    
];

const AdministrarPage = () => { 

    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = () => {
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };

    return (
        <div className="layout">
            <Sidebar />

            <div className="layout-content">
                <div className="layout-header">
                    <Header />
                </div>

                <main className="layout-main">
                    <div className="module-container">
                        <h1 className="module-title">Administrar</h1>

                        <div className="module-tabs" role="tablist" aria-label="Modulos de administracion">
                            <button type="button" className="module-tab active">Usuarios</button>
                            <button type="button" className="module-tab">Categorias</button>
                            <button type="button" className="module-tab">Productos</button>
                            <button type="button" className="module-tab">Punto de Venta</button>
                            <button type="button" className="module-tab">Metodos de Pago</button>
                            <button type="button" className="module-tab">Inventario</button>
                        </div>

                        <p className="module-description">
                            Gestiona el acceso de los usuarios al sistema
                        </p>

                        <div className="module-filter-panel">
                            <div className="module-search">
                                <svg className="module-search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m21 21-4.35-4.35m1.1-5.4a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z" />
                                </svg>
                                <input
                                    type="text"
                                    className="module-search-input"
                                    placeholder="Buscar usuario"
                                />
                            </div>

                            <div className="module-toolbar-right">
                                <button type="button" className="module-btn module-btn-primary" onClick={() => openModal()}>
                                    Nuevo Usuario
                                </button>
                            </div>
                        </div>

                        <div className="module-table-wrapper">
                            <table className="module-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Usuario</th>
                                        <th>Rol</th>
                                        <th>Correo</th>
                                        <th>Estado</th>
                                        <th>Accion</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {usuariosDemo.map((usuario) => (
                                        <tr key={usuario.id}>
                                            <td className="module-table-checkbox">
                                                <input type="checkbox" className="module-checkbox" aria-label={`Seleccionar ${usuario.usuario}`} />
                                            </td>
                                            <td>{usuario.usuario}</td>
                                            <td>
                                                <span className={`module-badge ${usuario.badge}`}>
                                                    {usuario.rol}
                                                </span>
                                            </td>
                                            <td>{usuario.correo}</td>
                                            <td>
                                                <span className={usuario.estado === 'Activo' ? 'module-status-active' : 'module-status-inactive'}>
                                                    {usuario.estado}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="module-table-actions">
                                                    <button type="button" className="module-btn module-btn-icon module-btn-danger" title="Eliminar">
                                                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18 18 6M6 6l12 12" />
                                                        </svg>
                                                    </button>
                                                    <button type="button" className="module-btn module-btn-icon" title="Ver">
                                                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.25 12s3.75-6.75 9.75-6.75S21.75 12 21.75 12 18 18.75 12 18.75 2.25 12 2.25 12Z" />
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                                                        </svg>
                                                    </button>
                                                    <button type="button" className="module-btn module-btn-icon" title="Editar">
                                                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="module-footer">
                            <div className="module-pagination" aria-label="Paginacion">
                                <button type="button" className="module-page-btn disabled" disabled>{"<<"}</button>
                                <button type="button" className="module-page-btn disabled" disabled>{"<"}</button>
                                <button type="button" className="module-page-btn active">1</button>
                                <button type="button" className="module-page-btn">2</button>
                                <button type="button" className="module-page-btn">3</button>
                                <span className="module-page-ellipsis">...</span>
                                <button type="button" className="module-page-btn">{">>"}</button>
                                <button type="button" className="module-page-btn">{">"}</button>
                            </div>

                            <span className="module-results-text">
                                Mostrando del 1 al 10 de 97 resultados
                            </span>
                        </div>
                    </div>
                </main>
            </div>
        
        {/* MODAL AGREGAR NUEVO USUARIO  */}
        <Modal isOpen={isModalOpen} onClose={closeModal} title="Agregar Nuevo Usuario">
            <form className="modal-form">
                <div className="modal-form-group">
                    <label htmlFor="nombre" className="modal-form-label">Nombre Completo</label>
                    <input type="text" id="nombre" className="modal-form-input" placeholder="Ingrese el nombre completo" />
                </div>

                <div className="modal-form-group">
                    <label htmlFor="correo" className="modal-form-label">Correo Electrónico</label>
                    <input type="email" id="correo" className="modal-form-input" placeholder="Ingrese el correo electrónico" />
                </div>

                <div className="modal-form-group">
                    <label htmlFor="rol" className="modal-form-label">Rol</label>
                    <select id="rol" className="modal-form-select">
                        <option value="">Seleccione un rol</option>
                        <option value="admin">Admin</option>
                        <option value="cajero">Cajero</option>
                        <option value="mozo">Mozo</option>
                    </select>
                </div>

                <div className="modal-form-actions">
                    <button type="button" className="modal-btn" onClick={closeModal}>Cancelar</button>
                    <button type="submit" className="modal-btn modal-btn-primary">Guardar</button>
                </div>
            </form>
        </Modal>
          
        </div>
    );
}

export default AdministrarPage;
