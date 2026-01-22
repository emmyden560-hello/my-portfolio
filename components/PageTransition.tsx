'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { usePathname } from "next/navigation";

const PageTransit = ({ children }: { children: React.ReactNode }) => {
    const pathname = usePathname();

    return (
        <AnimatePresence>

            <div key={pathname} className="h-full">
                <motion.div initial={{ opacity: 1 }}
                    animate={{
                        opacity: 0,
                        transition: { delay: 1, duration: 0.4, ease: 'easeInOut' }
                    }}
                    className="fixed top-0 left-0 w-full h-screen bg-primary z-40 pointer-events-none" />
                {children}
            </div>
        </AnimatePresence>
    )
}

export default PageTransit