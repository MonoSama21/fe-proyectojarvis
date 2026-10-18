import Sidebar from '../sections/Sidebar';
import Header from "../sections/Header";
import '../../styles/Modules.css';
import styles from "../../styles/Caja.module.css";

import Footer from '../sections/Footer';
import { useState, useEffect, use } from 'react'
import Modal from '../sections/Modal';

const CajaPage = () => { 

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
                        <h1 className="module-title">Caja</h1>
                    </div>

                    <div className={styles.cajaContainer}>
                        <div className={styles.cajaCard}>

                            <div className={styles.estadoHeader}>
                                Caja Cerrada
                            </div>

                            <div className={styles.cajaBody}>
                                <img
                                    src="/assets/caja/caja.svg"
                                    alt="Caja Cerrada"
                                    className={styles.cajaIcon}
                                />

                                <div className={styles.estado}>
                                    <span className={styles.estadoDot}></span>
                                    Inactivo
                                </div>
                            </div>

                            <button
                                className={styles.btnAbrirCaja}
                                onClick={openModal}
                            >
                                Click Para Aperturar
                            </button>

                        </div>
                    </div>     
                              
                </main>
            </div>
        
        </div>
    );
}

export default CajaPage;
