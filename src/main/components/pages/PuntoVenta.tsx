import Sidebar from '../sections/Sidebar';
import Header from "../sections/Header";
import '../../styles/Modules.css';
import styles from "../../styles/PuntoVenta.module.css";

import Footer from '../sections/Footer';
import { useState, useEffect, use } from 'react'
import Modal from '../sections/Modal';

const PuntoVentaPage = () => { 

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
                        <h1 className="module-title">Punto de Venta</h1>
                    </div>

                    <div className={styles.puntoVentaContainer}>
                            <img
                                src="/assets/punto_venta/cerrado_punto_venta.svg"
                                alt="Punto de Venta"
                                className={styles.punto_venta_cerrado}
                            />
                                                        <h1 className={styles.label_cerrado}>Abre o solicita una apertura de caja para poder realizar ventas</h1>

                    </div>      
                              
                </main>
            </div>
        
        </div>
    );
}

export default PuntoVentaPage;
