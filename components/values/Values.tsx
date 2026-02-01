'use client'

import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { useThaiData } from '@/lib/thai-context'
import { ValueModal } from './ValueModal'
import { ContactModal } from '@/components/contact/ContactModal'

export function Values() {
    const { values, isThai } = useThaiData()
    const containerRef = useRef<HTMLDivElement>(null)
    const [selectedValue, setSelectedValue] = useState<(typeof values)[0] | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isContactOpen, setIsContactOpen] = useState(false)

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    })

    // Smooth scroll progress
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    })

    // Animation ranges:
    // 0.0 - 0.4: Convergence (Coming from corners to center)
    // 0.4 - 0.6: Stay (Centered)
    // 0.6 - 1.0: Divergence (Moving back to corners/outside)

    // X Positions
    const x1 = useTransform(smoothProgress, [0, 0.4, 0.6, 1], ['-150%', '0%', '0%', '-150%'])
    const x2 = useTransform(smoothProgress, [0, 0.4, 0.6, 1], ['150%', '0%', '0%', '150%'])
    const x3 = useTransform(smoothProgress, [0, 0.4, 0.6, 1], ['-150%', '0%', '0%', '-150%'])
    const x4 = useTransform(smoothProgress, [0, 0.4, 0.6, 1], ['150%', '0%', '0%', '150%'])

    // Y Positions
    const y1 = useTransform(smoothProgress, [0, 0.4, 0.6, 1], ['-150%', '0%', '0%', '-150%'])
    const y2 = useTransform(smoothProgress, [0, 0.4, 0.6, 1], ['-150%', '0%', '0%', '-150%'])
    const y3 = useTransform(smoothProgress, [0, 0.4, 0.6, 1], ['150%', '0%', '0%', '150%'])
    const y4 = useTransform(smoothProgress, [0, 0.4, 0.6, 1], ['150%', '0%', '0%', '150%'])

    // Opacity: Low when far, full when converged
    const blockOpacity = useTransform(smoothProgress, [0, 0.2, 0.4, 0.6, 0.8, 1], [0, 0.3, 1, 1, 0.3, 0])

    // Scale: Small when far, normal when converged
    const blockScale = useTransform(smoothProgress, [0, 0.4, 0.6, 1], [0.5, 1, 1, 0.5])

    // Title animation
    const titleOpacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [1, 0.1, 0.1, 1])
    const titleScale = useTransform(smoothProgress, [0, 0.4, 0.6, 1], [1, 0.8, 0.8, 1])

    const handleOpenModal = (value: (typeof values)[0]) => {
        setSelectedValue(value)
        setIsModalOpen(true)
    }

    const handleContact = () => {
        setIsModalOpen(false)
        setTimeout(() => setIsContactOpen(true), 300)
        const contactSection = document.getElementById('contact')
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <section
            ref={containerRef}
            className="relative h-[180vh] bg-black"
            id="values"
        >
            <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
                {/* Title Section - Fades out as blocks converge */}
                <motion.div
                    style={{ opacity: titleOpacity, scale: titleScale }}
                    className="absolute z-0 text-center px-4"
                >
                    <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-white uppercase italic">
                        {isThai ? 'ตัวตน' : 'OUR'} <span className="text-cyan-500">{isThai ? 'หลัก' : 'CORE'}</span> {isThai ? 'ของเรา' : 'DNA'}
                    </h2>
                    <p className="text-gray-500 text-sm md:text-base tracking-[0.3em] uppercase mt-6 font-bold">
                        {isThai ? 'เลื่อนเพื่อหลอมรวมตัวตนของเรา' : 'Scroll to converge our essence'}
                    </p>
                </motion.div>

                {/* The 4 Squares Container - Resized to fit screen */}
                <div className="relative w-full max-w-[95vw] h-[70vh] md:max-w-[700px] md:h-[650px] pointer-events-none mt-12 md:mt-16">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="grid grid-cols-2 gap-3 md:gap-4 w-full h-full p-4 pointer-events-auto">
                            {/* Top Left */}
                            <motion.div
                                style={{ x: x1, y: y1, opacity: blockOpacity, scale: blockScale }}
                                className="w-full h-full group cursor-pointer"
                                onClick={() => handleOpenModal(values[0])}
                            >
                                <div className="w-full h-full bg-cyan-500/[0.1] backdrop-blur-md border border-cyan-500/20 rounded-[30px] md:rounded-[40px] flex flex-col items-center justify-center relative overflow-hidden transition-all duration-500 group-hover:bg-cyan-500/20 group-hover:border-cyan-500 group-hover:shadow-[0_0_50px_rgba(34,211,238,0.2)]">
                                    <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-cyan-500 rounded-tl-[30px] md:rounded-tl-[40px]" />
                                    <span className="text-xl md:text-4xl font-black text-cyan-400 tracking-tighter group-hover:scale-110 transition-transform duration-500">
                                        {values[0].word}
                                    </span>
                                </div>
                            </motion.div>

                            {/* Top Right */}
                            <motion.div
                                style={{ x: x2, y: y2, opacity: blockOpacity, scale: blockScale }}
                                className="w-full h-full group cursor-pointer"
                                onClick={() => handleOpenModal(values[1])}
                            >
                                <div className="w-full h-full bg-purple-500/[0.1] backdrop-blur-md border border-purple-500/20 rounded-[30px] md:rounded-[40px] flex flex-col items-center justify-center relative overflow-hidden transition-all duration-500 group-hover:bg-purple-500/20 group-hover:border-purple-500 group-hover:shadow-[0_0_50px_rgba(168,85,247,0.2)]">
                                    <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-purple-500 rounded-tr-[30px] md:rounded-tr-[40px]" />
                                    <span className="text-xl md:text-4xl font-black text-purple-400 tracking-tighter group-hover:scale-110 transition-transform duration-500">
                                        {values[1].word}
                                    </span>
                                </div>
                            </motion.div>

                            {/* Bottom Left */}
                            <motion.div
                                style={{ x: x3, y: y3, opacity: blockOpacity, scale: blockScale }}
                                className="w-full h-full group cursor-pointer"
                                onClick={() => handleOpenModal(values[2])}
                            >
                                <div className="w-full h-full bg-amber-500/[0.1] backdrop-blur-md border border-amber-500/20 rounded-[30px] md:rounded-[40px] flex flex-col items-center justify-center relative overflow-hidden transition-all duration-500 group-hover:bg-amber-500/20 group-hover:border-amber-500 group-hover:shadow-[0_0_50px_rgba(245,158,11,0.2)]">
                                    <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-amber-500 rounded-bl-[30px] md:rounded-bl-[40px]" />
                                    <span className="text-xl md:text-4xl font-black text-amber-400 tracking-tighter group-hover:scale-110 transition-transform duration-500">
                                        {values[2].word}
                                    </span>
                                </div>
                            </motion.div>

                            {/* Bottom Right */}
                            <motion.div
                                style={{ x: x4, y: y4, opacity: blockOpacity, scale: blockScale }}
                                className="w-full h-full group cursor-pointer"
                                onClick={() => handleOpenModal(values[3])}
                            >
                                <div className="w-full h-full bg-green-500/[0.1] backdrop-blur-md border border-green-500/20 rounded-[30px] md:rounded-[40px] flex flex-col items-center justify-center relative overflow-hidden transition-all duration-500 group-hover:bg-green-500/20 group-hover:border-green-500 group-hover:shadow-[0_0_50px_rgba(34,197,94,0.2)]">
                                    <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-green-500 rounded-br-[30px] md:rounded-br-[40px]" />
                                    <span className="text-xl md:text-4xl font-black text-green-400 tracking-tighter group-hover:scale-110 transition-transform duration-500">
                                        {values[3].word}
                                    </span>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>

            <ValueModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onContact={handleContact}
                value={selectedValue}
            />
            <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
        </section>
    )
}
