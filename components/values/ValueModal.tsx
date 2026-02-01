'use client'

import { useEffect, useState } from 'react'
import { X, ArrowRight, Target, Eye, Shield, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useThaiData } from '@/lib/thai-context'
interface ValueModalProps {
    isOpen: boolean
    onClose: () => void
    onContact: () => void
    value: {
        title: string
        word: string
        description: string
        details: string
        icon: string
        color: string
    } | null
}

const icons = {
    Target: Target,
    Eye: Eye,
    Shield: Shield,
    Sparkles: Sparkles,
}

export function ValueModal({ isOpen, onClose, onContact, value }: ValueModalProps) {
    const { isThai, labels } = useThaiData()
    const [isVisible, setIsVisible] = useState(false)
    const [touchedElement, setTouchedElement] = useState<string | null>(null)
    const [triggerShine, setTriggerShine] = useState(false)

    useEffect(() => {
        if (isOpen) {
            const timer = setTimeout(() => setIsVisible(true), 10)
            const shineTimer = setTimeout(() => setTriggerShine(true), 800)
            document.body.style.overflow = 'hidden'

            const handleKeyDown = (e: KeyboardEvent) => {
                if (e.key === 'Escape') onClose()
            }
            window.addEventListener('keydown', handleKeyDown)

            return () => {
                clearTimeout(timer)
                clearTimeout(shineTimer)
                window.removeEventListener('keydown', handleKeyDown)
            }
        } else {
            const timer = setTimeout(() => setIsVisible(false), 300)
            const shineTimer = setTimeout(() => setTriggerShine(false), 0)
            document.body.style.overflow = 'unset'
            return () => {
                clearTimeout(timer)
                clearTimeout(shineTimer)
            }
        }
    }, [isOpen, onClose])

    if (!isOpen && !isVisible) return null

    const Icon = value ? icons[value.icon as keyof typeof icons] : Target

    return (
        <div
            className={cn(
                'fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 transition-all duration-500',
                isOpen ? 'bg-black/80 backdrop-blur-sm opacity-100' : 'bg-black/0 backdrop-blur-0 opacity-0'
            )}
            onClick={onClose}
        >
            <div
                className={cn(
                    'relative w-full max-w-4xl md:min-h-[500px] max-h-[90vh] flex flex-col md:flex-row bg-[#0a0a0a] border border-white/10 rounded-[30px] shadow-2xl transition-all duration-500 shadow-cyan-900/20 overflow-hidden',
                    isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-8'
                )}
                onClick={(e) => e.stopPropagation()}
                onTouchStart={() => setTouchedElement('modal')}
                onTouchEnd={() => setTouchedElement(null)}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-50 p-2 text-white/50 hover:text-white transition-all hover:scale-110 active:scale-95 bg-black/20 hover:bg-white/10 rounded-full backdrop-blur-md"
                >
                    <X className="w-5 h-5" />
                </button>

                <div
                    className={cn(
                        "relative w-full md:w-[40%] h-48 md:h-auto flex items-center justify-center overflow-hidden bg-gradient-to-br transition-all duration-700 group/image",
                        value?.color || "from-cyan-500 to-blue-500",
                        touchedElement === 'image' && 'scale-105'
                    )}
                    onTouchStart={() => setTouchedElement('image')}
                    onTouchEnd={() => setTouchedElement(null)}
                >
                    <div className="absolute inset-0 bg-black/20 group-hover/image:bg-black/0 transition-colors duration-700" />
                    <Icon className={cn(
                        "w-24 h-24 text-white relative z-10 transition-all duration-700",
                        (touchedElement === 'image' || touchedElement === 'modal') ? 'scale-110 rotate-6 drop-shadow-[0_0_30px_rgba(255,255,255,0.6)]' : 'group-hover/image:scale-110 group-hover/image:rotate-6 group-hover/image:drop-shadow-[0_0_30px_rgba(255,255,255,0.6)]'
                    )} />

                    <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/80 via-black/20 to-transparent" />
                    <div
                        className="absolute bottom-6 left-6 md:bottom-10 md:left-10 flex flex-col items-start space-y-3 group/text cursor-default"
                        onTouchStart={() => setTouchedElement('title')}
                        onTouchEnd={() => setTouchedElement(null)}
                    >
                        <span className={cn(
                            "px-3 py-1 text-[10px] font-bold tracking-[0.2em] uppercase bg-white text-black rounded-full transition-all duration-500",
                            touchedElement === 'title' ? 'bg-cyan-400 scale-110' : 'group-hover/text:bg-cyan-400 group-hover/text:scale-110'
                        )}>
                            {value?.title}
                        </span>
                        <h2 className={cn(
                            "text-3xl md:text-5xl font-black tracking-tighter text-white uppercase leading-tight transition-all duration-500",
                            touchedElement === 'title' ? 'scale-110 origin-left text-cyan-400' : 'group-hover/text:scale-110 group-hover/text:origin-left group-hover/text:text-cyan-400'
                        )}>
                            {value?.word}
                        </h2>
                    </div>
                </div>

                <div className="flex-1 p-6 md:p-12 flex flex-col justify-between bg-white/[0.02] backdrop-blur-3xl overflow-y-auto custom-scrollbar">
                    <div className="space-y-10">
                        <div
                            className="space-y-4 group/item cursor-default"
                            onTouchStart={() => setTouchedElement('desc')}
                            onTouchEnd={() => setTouchedElement(null)}
                        >
                            <div className={cn(
                                "flex items-center gap-2 text-cyan-400 transition-all duration-500 origin-left",
                                (touchedElement === 'desc') ? 'scale-110 text-cyan-300' : 'group-hover/item:scale-110 group-hover/item:text-cyan-300'
                            )}>
                                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                                <h3 className="text-[11px] font-bold tracking-[0.3em] uppercase">
                                    {isThai ? 'ข้อมูลเบื้องต้น' : 'DESCRIZIONE'}
                                </h3>
                            </div>
                            <p className={cn(
                                "text-xl md:text-2xl text-gray-200 font-medium leading-tight transition-all duration-500",
                                (touchedElement === 'desc') ? 'text-white translate-x-2' : 'group-hover/item:text-white group-hover/item:translate-x-2'
                            )}>
                                {value?.description}
                            </p>
                        </div>

                        <div
                            className="space-y-4 pt-8 border-t border-white/5 group/details cursor-default"
                            onTouchStart={() => setTouchedElement('details')}
                            onTouchEnd={() => setTouchedElement(null)}
                        >
                            <div className={cn(
                                "flex items-center gap-2 text-purple-400 transition-all duration-500 origin-left",
                                (touchedElement === 'details') ? 'scale-110 text-purple-300' : 'group-hover/details:scale-110 group-hover/details:text-purple-300'
                            )}>
                                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                                <h3 className="text-[11px] font-bold tracking-[0.3em] uppercase">
                                    {isThai ? 'รายละเอียด' : 'DETTAGLI'}
                                </h3>
                            </div>
                            <p className={cn(
                                "text-gray-400 text-sm md:text-base leading-relaxed transition-all duration-500",
                                (touchedElement === 'details') ? 'text-gray-200 translate-x-1' : 'group-hover/details:text-gray-200 group-hover/details:translate-x-1'
                            )}>
                                {value?.details}
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={onContact}
                        onTouchStart={() => setTouchedElement('btn')}
                        onTouchEnd={() => setTouchedElement(null)}
                        className={cn(
                            'w-full mt-10 flex items-center justify-center gap-3 bg-white text-black py-4.5 rounded-2xl font-black tracking-[0.2em] uppercase transition-all duration-500 group/btn',
                            'hover:bg-cyan-400 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(34,211,238,0.4)]',
                            'active:scale-95 active:bg-cyan-500',
                            touchedElement === 'btn' && 'bg-cyan-400 scale-[1.02] shadow-[0_0_40px_rgba(34,211,238,0.4)]',
                            triggerShine && 'animate-button-glow'
                        )}
                    >
                        <span>{labels.contact}</span>
                        <ArrowRight className="w-5 h-5 transition-transform duration-500 group-hover/btn:translate-x-2" />
                    </button>
                </div>
            </div>
        </div>
    )
}
