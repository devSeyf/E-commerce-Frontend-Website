import React from 'react';
import './Hero.css';
import { motion } from 'framer-motion';
import arrow_icon from "../Assets/arrow.png";
import hand_icon from '../Assets/hand_icon.png';
import hero_img from '../Assets/hero_image.png';


export default function Hero() {
  return (
    <section className="hero" aria-label="Hero section with latest collections">
        <div className="hero-bg-blob hero-bg-blob--one" aria-hidden="true" />
        <div className="hero-bg-blob hero-bg-blob--two" aria-hidden="true" />
        <motion.div
            className="hero-left"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
        >
            <h2 className="hero-eyebrow">New Arrivals Only</h2>
            <div>
                <div className="hero-hand-icon">
                    <p className="hero-gradient-text">new</p>
                    <motion.img
                        src={hand_icon}
                        alt="Waving hand"
                        loading="lazy"
                        whileHover={{ rotate: 12 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 10 }}
                    />
                </div>
                <p className="hero-gradient-text">collections</p>
                <p className="hero-gradient-text">for everyone</p>
            </div>
            <motion.button
                type="button"
                className="hero-latest-btn"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                aria-label="Browse latest collection"
            >
                <span>Latest Collection</span>
                <motion.img
                    src={arrow_icon}
                    alt="Arrow icon"
                    loading="lazy"
                    animate={{ x: [0, 6, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                />
            </motion.button>
        </motion.div>

        <motion.div
            className="hero-right"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
        >
            <motion.img
                className="hero-image"
                src={hero_img}
                alt="Fashion model showcasing new arrivals"
                loading="lazy"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
        </motion.div>
    </section>
  )
}
