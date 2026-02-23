/**
 * PageTransition - Semicircular transition overlay using Framer Motion
 */

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

/**
 * Hook to navigate with the semi-circular transition animation.
 */
export function usePageTransition() {
    const navigate = useNavigate()
    const [animating, setAnimating] = useState(false)
    const [targetPath, setTargetPath] = useState<string | null>(null)

    const triggerTransition = (path: string) => {
        setTargetPath(path)
        setAnimating(true)
    }

    useEffect(() => {
        if (!animating || !targetPath) return

        // We navigate after the curtain covers the screen (approx 400ms into the 800ms animation)
        const timer = setTimeout(() => {
            navigate(targetPath)
            // The overlay will be removed when the new page renders, 
            // unless we want it to slide out on the next page too.
            // For now, simpler: it covers, we navigate.
            setAnimating(false)
            setTargetPath(null)
        }, 800)

        return () => clearTimeout(timer)
    }, [animating, targetPath, navigate])

    return { triggerTransition, animating }
}

/**
 * TransitionOverlay - Framer Motion component for the semicircular curtain.
 */
export function TransitionOverlay({ animating }: { animating: boolean }) {
    return (
        <AnimatePresence>
            {animating && (
                <motion.div
                    className="page-transition-curtain"
                    initial={{ x: '100vw' }}
                    animate={{ x: '-150vw' }} // We move it past the left edge (100vw + 50vw of the curve)
                    exit={{ opacity: 0 }}
                    transition={{
                        duration: 0.8,
                        ease: [0.76, 0, 0.24, 1], // Custom cubic-bezier for a smooth sweep
                    }}
                    style={{ position: 'fixed', top: 0, left: 0, zIndex: 10000 }}
                />
            )}
        </AnimatePresence>
    )
}
