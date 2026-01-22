'use client';

import { AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import Stairs from "./Stairs";


const Staireffect = () => {
    const pathname = usePathname();

    return (
        <>
            <AnimatePresence mode="wait">
                <div key={pathname}>
                    <div className="h-screen w-full fixed top-0 left-0 right-0 pointer-events-none z-50 flex">
                        <Stairs />
                    </div>
                </div>
            </AnimatePresence>
        </>

    );
}

export default Staireffect