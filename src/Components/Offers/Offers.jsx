import React from 'react';
import './Offers.css';
import exclusive_img from '../Assets/exclusive_image.png';
import { motion } from 'framer-motion';

export default function Offers() {
  return (
    <section className='offers' aria-label="Exclusive offers">
        <motion.div
            className="offers-left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
        >
            <h1>Exclusive</h1>
            <h1>Offers For You</h1>
            <p>ONLY ON BEST SELLERS PRODUCTS</p>
            <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
            >
                Check Now
            </motion.button>
        </motion.div>
        
        <motion.div
            className="offers-right"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.05 }}
        >
            <motion.img
                src={exclusive_img}
                alt="Exclusive product"
                loading="lazy"
                className="offers-image"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.03 }}
            />
        </motion.div>

    </section>
  )
}
