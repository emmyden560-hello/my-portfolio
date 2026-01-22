import Link from 'next/link';
import { Button } from './ui/button';
import Nav from './Nav';
import { MobileNav } from './MobileNav';


const Header = () => {
    return (
        <header className='py-8 px-6 xl:py-12'>
            <div className="container mx-auto flex justify-between items-center">
                <Link href='/'>
                    <h1 className='text-4xl font-semibold'>
                        Emmy<span className='text-accent'>.</span>
                    </h1>
                </Link>
                {/* Desktop nav */}
                <div className="hidden lg:flex items-center gap-8">
                    <Nav />
                    <Link href='/contact'>
                        <Button>Hire me</Button>
                    </Link>
                </div>

                {/* mobile */}
                <div className="lg:hidden">
                    <MobileNav />
                </div>
            </div>
        </header>
    )
}

export default Header