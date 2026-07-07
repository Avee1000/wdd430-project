import Image from 'next/image';
import { roboto } from "@/app/fonts";

export default function Home() {
  return (
    <div>
      <div className="relative h-[80dvh] w-full">
        {/* Background Image Container */}
        <div className="absolute inset-0">
          <Image
            src="/hehe.png"
            alt="Kitchen Background"
            fill
            className="object-cover"
            priority
          />
          {/* Overlay to ensure text readability */}
          <div className="absolute inset-0 bg-black/85" />
        </div>

        {/* Content Container - Left Aligned */}
        <div className="relative flex h-full items-center px-0 sm:px-12 max-sm:flex max-sm:justify-center max-sm:text-center">
          <div className="w-[62.5%] p-8 rounded-lg sm:ml-13 text-white">
            <section>
              <p className={`${roboto.className} text-[clamp(0.5rem,5vw,3rem)] font-black leading-tight`}>
                Master Your Kitchen, <br></br>Reduce Your Waste
              </p>
              <p className={`${roboto.className} text-[clamp(0.5rem,2vw,1.5rem)] leading-5.5 tracking-tight font-[250] italic max-sm:leading-2.5`}>
                Track your inventory in real-time, generate smarter shopping lists,
                and keep your kitchen organized effortlessly.
              </p>
            </section>
            <span className='border-t border-white block my-4.5 max-sm:my-3 w-[62.5%]'></span>
            <div className="flex justify-start max-sm:justify-center">
              <a
                href="/inventory"
                className="text-[clamp(0.5rem,1.8vw,1.3rem)] border-2 border-[#dca36a] text-[#dca36a] px-6 py-3 rounded-lg font-bold hover:bg-[#dca36a] hover:text-brand-text transition-colors"
              >
                Browse Inventory
              </a>
            </div>
          </div>
        </div>
      </div>

      <main className='flex justify-center'>
        <div className='sm:max-w-250 flex flex-row max-sm:flex-col w-full justify-center items-center'>
          <section className="welcome  self-center mx-auto my-0 bg-brand-background/80 px-2 py-8 text-center text-brand-text">
            <div className="welcome-content max-w-300 mx-auto my-0 *:not-[.span]:my-5">
              <h2 className="brand text-[clamp(1rem,5vw,2.5rem)] mb-4 font-bold px-2">Stop Overbuying.<span className='text-brand-background bg-brand-text p-2 rounded-lg'>Start Saving.</span></h2>
              <p className='text-clamp[{1rem,1.2vw,1.5rem}] italic px-10'>It’s easy to buy a third jar of cinnamon when you can’t remember if you have one at home. KitchenInventory helps you track exactly what’s in your pantry, helping you save money on every grocery trip and reduce the amount of food that ends up in the bin.</p>
              <span className='span flex justify-center w-full'>
                <span className='block size-5 rounded-full bg-brand-text'></span>
              </span>
            </div>
          </section>
          {/*oooooooo*/}
          <section className="flex bg-brand-surface p-12 md:p-16  flex-col justify-center border-l border-brand-background/70">
            <div className="max-w-md mx-auto space-y-8">
              <h3 className="text-3xl font-bold text-brand-text">
                Smart Organization
              </h3>

              <div className="space-y-6">
                {[
                  { title: "Real-time Tracking", desc: "Know exactly what's in your pantry from anywhere." },
                  { title: "Smart Shopping Lists", desc: "Turn 'needed' items into a digital list in one tap." },
                  { title: "Expiry Alerts", desc: "Never let food go to waste again with automated reminders." }
                ].map((feature, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="mt-1.5 size-3 bg-brand-primary rounded-full shrink-0" />
                    <div>
                      <h4 className="font-bold text-brand-text">{feature.title}</h4>
                      <p className={`${roboto.className}text-brand-text/70 font-[250] italic text-sm`}>{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <a
                  href="/inventory"
                  className="inline-block border-2 border-brand-primary text-brand-primary px-8 py-3 rounded-md font-bold hover:bg-brand-primary hover:text-white transition-all"
                >
                  Start Inventory
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>

  );
}