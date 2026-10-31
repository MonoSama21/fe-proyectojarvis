import { motion } from 'framer-motion'
import couplePhoto from '../../assets/img/foto.png'
import sunsetPhoto from '../../assets/img/mylene2401-couple-8273974_1280.jpg'
import coupleIllustration from '../../assets/img/pareja-ilustracion.png'

export const Gallery = () => {
  // Placeholder para imágenes - puedes reemplazar con imágenes reales
  const images = [
    { id: 1, alt: 'Vivian y Dieter', source: couplePhoto },
    { id: 2, alt: 'Un momento especial', source: sunsetPhoto },
    { id: 3, alt: 'Nuestra historia', source: coupleIllustration },
    { id: 4, alt: 'Recuerdos compartidos', source: couplePhoto },
    { id: 5, alt: 'Juntos para siempre', source: sunsetPhoto },
    { id: 6, alt: 'El comienzo de una vida', source: coupleIllustration },
  ]

  return (
    <section className="home-section home-gallery bg-gradient-to-br from-gold-50 via-white to-rose-50 px-4 py-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-script text-6xl md:text-7xl text-rose-600 mb-4">
            Momentos Especiales
          </h2>
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="h-px w-20 bg-gold-400"></div>
            <div className="w-2 h-2 bg-gold-400 rounded-full"></div>
            <div className="h-px w-20 bg-gold-400"></div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group"
            >
              <img
                src={image.source}
                alt={image.alt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <p className="text-white p-4 font-serif text-lg">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600 italic">
            * Agrega tus propias fotos en la carpeta de imágenes para personalizar esta sección
          </p>
        </motion.div>
      </div>
    </section>
  )
}
