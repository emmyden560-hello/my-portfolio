import { Photo } from "@/components/Photo";
import { Socials } from "@/components/Socials";
import { Stats } from "@/components/Stats";
import { Button } from "@/components/ui/button";
import { FiDownload } from 'react-icons/fi'

export default function Home() {
  return (
    <section className="h-full">
      <div className="container mx-auto h-full ">
        <div className="flex flex-col lg:flex-row items-center justify-between xl:pt-8 xl:pb-24">
          {/* text */}
          <div className="text-center lg:text-left order-2 lg:order-none">
            <span>Frontend Developer</span>
            <h1 className="h1 mb-6">
              Hello I'm <br /><span className="text-accent">Emmanuel Denis</span>
            </h1>
            <p className="max-w-[500px] mb-9 text-white/80">
              I excel at creating UI and digital experience and I am proficient in various languages, technologies and frameworks.
            </p>
            {/* btn and socials */}
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <Button variant='outline' size='lg' className="uppercase flex items-center gap-2">
                <a href="/CV Resume.pdf"
                  download
                >Download CV
                </a>
                <FiDownload className="text-xl" />
              </Button>
              <div className="mb-8 lg:mb-0">
                <Socials containerStyles="flex gap-6"
                  iconStyles="w-9 h-9 border-accent border rounded-full flex justify-center items-center text-base text-accent hover:bg-accent hover:text-primary transition-all duration-500" />
              </div>
            </div>
          </div>
          {/* photo */}
          <div className="hidden lg:block order-1 lg:order-none mb-8 lg:mb-0">
            <Photo />
          </div>
        </div>
      </div>
      <div>
        <Stats />
      </div>
    </section>
  );
}
