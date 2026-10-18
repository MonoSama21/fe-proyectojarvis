import Sidebar from '../sections/Sidebar';
import Header from "../sections/Header";
import '../../styles/Modules.css';
import styles from "../../styles/Carta.module.css";

import Footer from '../sections/Footer';
import { useState, useEffect, use } from 'react'
import Modal from '../sections/Modal';

const productosDemo = [
  {
    id: 1,
    nombre: "Jugo de Papaya",
    descripcion: "Jugo natural de papaya",
    precio: 4,
    estado: true,
    imagen: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4"
  },
    {
    id: 1,
    nombre: "Jugo de Papaya",
    descripcion: "Jugo natural de papaya",
    precio: 4,
    estado: true,
    imagen: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4"
  },
    {
    id: 1,
    nombre: "Jugo de Papaya",
    descripcion: "Jugo natural de papaya",
    precio: 4,
    estado: true,
    imagen: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4"
  },
    {
    id: 1,
    nombre: "Jugo de Papaya",
    descripcion: "Jugo natural de papaya",
    precio: 4,
    estado: true,
    imagen: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4"
  },
    {
    id: 1,
    nombre: "Jugo de Papaya",
    descripcion: "Jugo natural de papaya",
    precio: 4,
    estado: true,
    imagen: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4"
  },
  {
    id: 2,
    nombre: "Jugo de Fresa",
    descripcion: "Jugo natural de fresa",
    precio: 7,
    estado: false,
    imagen: "https://images.unsplash.com/photo-1553530666-ba11a7da3888"
  },
  {
    id: 3,
    nombre: "Triple de Jamón",
    descripcion: "Triple especial con jamón",
    precio: 8,
    estado: true,
    imagen: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af"
  },
      {
    id: 1,
    nombre: "Jugo de Papaya",
    descripcion: "Jugo natural de papaya",
    precio: 4,
    estado: true,
    imagen: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4"
  },
  {
    id: 2,
    nombre: "Jugo de Fresa",
    descripcion: "Jugo natural de fresa",
    precio: 7,
    estado: false,
    imagen: "https://images.unsplash.com/photo-1553530666-ba11a7da3888"
  },
  {
    id: 3,
    nombre: "Triple de Jamón",
    descripcion: "Triple especial con jamón",
    precio: 8,
    estado: true,
    imagen: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af"
  },
    {
    id: 2,
    nombre: "Jugo de Fresa",
    descripcion: "Jugo natural de fresa",
    precio: 7,
    estado: false,
    imagen: "https://images.unsplash.com/photo-1553530666-ba11a7da3888"
  },
  {
    id: 3,
    nombre: "Triple de Jamón",
    descripcion: "Triple especial con jamón",
    precio: 8,
    estado: true,
    imagen: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af"
  }
];

const CartaPage = () => { 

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
                        <h1 className="module-title">Carta y Productos</h1>

                      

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
                                    placeholder="Buscar platos..."
                                />
                            </div>

                            <div className="module-toolbar-right">
                                <button type="button" className="module-btn module-btn-primary" onClick={() => openModal()}>
                                    Nuevo Usuario
                                </button>
                            </div>
                        </div>

                        <div className="module-tabs" role="tablist" aria-label="Modulos de administracion">
                            <button type="button" className="module-tab active">Desayuno</button>
                            <button type="button" className="module-tab">Almuerzo</button>
                            <button type="button" className="module-tab">Cena</button>
                            <button type="button" className="module-tab">Entradas</button>
                            <button type="button" className="module-tab">Postres</button>
                            <button type="button" className="module-tab">Extras</button>
                        </div>

                        <div className={styles.grid}>
                            {productosDemo.map((producto) => (
                                <div
                                    key={producto.id}
                                    className={styles.card}
                                >
                                    <div className={styles.info}>

                                        <h3 className={styles.nombre}>
                                            {producto.nombre}
                                        </h3>

                                        <p className={styles.descripcion}>
                                            {producto.descripcion}
                                        </p>

                                        <div className={styles.footer}>

                                            <span className={styles.precio}>
                                                S/ {producto.precio}
                                            </span>

                                            <div className={styles.estado}>

                                                <span
                                                    className={`${styles.switch} ${
                                                        producto.estado
                                                            ? styles.activo
                                                            : styles.inactivo
                                                    }`}
                                                />

                                                <span
                                                    className={
                                                        producto.estado
                                                            ? styles.estadoActivo
                                                            : styles.estadoInactivo
                                                    }
                                                >
                                                    {producto.estado
                                                        ? "Activo"
                                                        : "Inactivo"}
                                                </span>

                                            </div>

                                        </div>

                                    </div>

                                    <div className={styles.imagenContainer}>
                                        <img
                                            src={producto.imagen}
                                            alt={producto.nombre}
                                            className={styles.imagen}
                                        />
                                    </div>

                                </div>
                            ))}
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
            <Modal isOpen={isModalOpen} onClose={closeModal} title="Nuevo Producto">
                <form className="modal-form">

                    {/* GRID */}
                    <div className="modal-grid">

                    <div className="modal-form-group">
                        <label className="modal-form-label">Nombre del producto *</label>
                        <input className="modal-form-input" type="text" />
                    </div>

                    <div className="modal-form-group">
                        <label className="modal-form-label">Descripción</label>
                        <input className="modal-form-input" type="text" />
                    </div>

                    <div className="modal-form-group">
                        <label className="modal-form-label">Precio (S/)</label>
                        <input className="modal-form-input" type="number" />
                    </div>

                    <div className="modal-form-group">
                        <label className="modal-form-label">Categoría</label>
                        <select className="modal-form-select">
                        <option>Seleccione</option>
                        <option>Desayuno</option>
                        <option>Almuerzo</option>
                        </select>
                    </div>

                    <div className="modal-form-group">
                        <label className="modal-form-label">Estado</label>
                        <select className="modal-form-select">
                        <option>Activo</option>
                        <option>Inactivo</option>
                        </select>
                    </div>

                    {/* UPLOAD */}
                    <div className="modal-upload">
                        📄 Sube o arrastra una foto
                    </div>

                    </div>

                    {/* BOTONES */}
                    <div className="modal-actions">
                    <button type="button" className="btn-danger" onClick={closeModal}>
                        Cancelar
                    </button>
                    <button type="submit" className="btn-primary">
                        Crear Producto
                    </button>
                    </div>

                </form>

                </Modal>
          
        </div>
    );
}

export default CartaPage;
