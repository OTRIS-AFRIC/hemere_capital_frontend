import Image from "next/image";

export function HeroV3() {
  return (
    <section className="relative w-full min-h-[85vh] md:min-h-screen flex items-center justify-start overflow-hidden">
      {/* Image d'arrière-plan avec overlay sombre/teinté */}
      <div className="absolute inset-0 -z-10">
        <Image alt="Laplace - Gestion privée" className="object-cover object-center" fill priority src="/hero.jpg"/>
        {/* Overlay sombre teinté avec vos couleurs de marque (Deep Blue / Muted) */}
        <div 
          className="absolute inset-0 bg-[#313E45]/70 mix-blend-multiply" 
          aria-hidden="true" 
        />
        <div 
          className="absolute inset-0 bg-black/40" 
          aria-hidden="true" 
        />
      </div>

      {/* Contenu aligné en bas/milieu à gauche */}
      <div className="container mx-auto px-6 md:px-12 lg:px-20 pt-20 pb-16 relative z-10">
        <div className="max-w-3xl">
          {/* Titre Principal */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white tracking-wider font-semibold uppercase leading-tight">
           HEMERE CAPITAL
          </h1>

          {/* Ligne / Filet doré sous le titre */}
          <div 
            className="w-16 md:w-24 h-[3px] my-6 md:my-8"
            style={{ backgroundColor: "var(--brand-yellow, #f1ca73)" }}
          />

          {/* Sous-titre */}
          <p className="text-xl md:text-2xl lg:text-3xl text-white font-light leading-relaxed tracking-wide drop-shadow-sm">
            L’expertise patrimoniale au service de vos ambitions
          </p>
        </div>
      </div>
    </section>
  );
}