import React from 'react';
import { Link } from 'react-router-dom';
import { GlobalNavbar } from '../components/GlobalNavbar';
import { Footer } from '../components/Footer';

/**
 * Espacio preparado para la fotografía real de la autora.
 * Cuando se disponga de la imagen definitiva, asignar aquí su ruta pública o URL
 * sin necesidad de modificar el diseño de la página.
 */
const AUTHOR_PHOTO_SRC: string | null = null;
const AUTHOR_PHOTO_ALT = 'Victoria Maciass';

export const AboutAuthorPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#fbfbf9] text-stone-900 font-sans selection:bg-stone-200">
      <GlobalNavbar />

      <main className="flex-1 py-10 sm:py-14 md:py-20">
        <article className="max-w-3xl mx-auto px-5 sm:px-6">
          {/* Migas de pan */}
          <nav
            aria-label="Migas de pan"
            className="mb-8 sm:mb-10 text-sm text-stone-600 font-sans"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  to="/"
                  className="hover:text-[#163a2b] underline-offset-4 hover:underline transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b]"
                >
                  Inicio
                </Link>
              </li>
              <li aria-hidden="true" className="text-stone-400">
                /
              </li>
              <li className="text-stone-900 font-medium" aria-current="page">
                Sobre la autora
              </li>
            </ol>
          </nav>

          {/* Apartado 1: Sobre Victoria Maciass */}
          <section aria-labelledby="sobre-victoria-heading">
            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_220px] gap-8 md:gap-10 lg:gap-12 md:items-start">
              <div className="md:col-start-1 md:row-start-1">
                <h1
                  id="sobre-victoria-heading"
                  className="font-serif text-3xl sm:text-4xl md:text-[42px] font-bold tracking-tight text-stone-900 leading-[1.15]"
                >
                  Sobre Victoria Maciass
                </h1>
              </div>

              {/* Espacio editorial reservado para la fotografía real de la autora */}
              <div
                className="w-full max-w-[200px] sm:max-w-[220px] md:max-w-none md:col-start-2 md:row-start-1 md:row-span-2 md:pt-1"
                data-author-photo-slot="true"
              >
                {AUTHOR_PHOTO_SRC ? (
                  <figure className="m-0">
                    <img
                      src={AUTHOR_PHOTO_SRC}
                      alt={AUTHOR_PHOTO_ALT}
                      referrerPolicy="no-referrer"
                      className="w-full aspect-[4/5] object-cover rounded-2xl border border-stone-200/90 block bg-stone-100"
                    />
                  </figure>
                ) : (
                  <div
                    aria-hidden="true"
                    className="w-full aspect-[4/5] rounded-2xl bg-[#f3f1eb] border border-stone-200/90 flex flex-col items-center justify-center p-6 text-center select-none"
                  >
                    <span className="font-serif text-4xl sm:text-[44px] font-medium tracking-[0.06em] text-[#163a2b]/80 leading-none">
                      VM
                    </span>
                    <span className="mt-4 w-8 h-px bg-stone-300" />
                    <span className="mt-4 font-serif text-sm tracking-wide text-stone-600">
                      Victoria Maciass
                    </span>
                  </div>
                )}
              </div>

              <div className="md:col-start-1 md:row-start-2 space-y-5 text-[16px] sm:text-[17px] text-stone-700 leading-[1.8] font-sans">
                <p>
                  Me llamo Victoria Maciass y soy una persona inquieta por naturaleza. Siempre me ha gustado aprender, investigar y descubrir nuevas formas de hacer las cosas. Me interesan especialmente aquellos conocimientos que pueden ayudarnos a vivir mejor, comprender lo que nos rodea y encontrar soluciones prácticas a las pequeñas y grandes cuestiones de la vida cotidiana.
                </p>

                <p>
                  A lo largo de los años, mi curiosidad me ha llevado por caminos muy diferentes. La salud y la nutrición han ocupado un lugar importante en mi vida, pero también el bienestar emocional, la cocina, los animales, el crecimiento personal y las actividades creativas. Puede parecer que son mundos muy distintos, pero para mí todos tienen algo en común: el deseo de aprender y de aprovechar mejor lo que la vida nos ofrece.
                </p>
              </div>
            </div>

            <div className="mt-6 max-w-[66ch] space-y-5 text-[16px] sm:text-[17px] text-stone-700 leading-[1.8] font-sans">
              <p>
                Mi interés por el cuidado de la salud nació, en buena medida, de mis propias experiencias. He conocido de cerca las dificultades relacionadas con el peso, la ansiedad y el estrés, y he comprendido lo importante que resulta prestar atención tanto al cuerpo como a la mente. Esa inquietud me llevó a formarme, estudiar diferentes materias y profundizar en temas relacionados con la nutrición, los hábitos saludables y el bienestar personal.
              </p>

              <p>
                También disfruto enormemente de la cocina. Me gusta trabajar con ingredientes naturales, experimentar con recetas y aprovechar los productos de mi pequeña huerta. Cultivar algunos de mis propios alimentos me ha enseñado a valorar las cosas sencillas, a tener paciencia y a disfrutar de todo el proceso, desde la tierra hasta el plato.
              </p>

              <p>
                Los animales también forman parte de mis intereses. Comprender su comportamiento, conocer sus necesidades y aprender a mejorar la convivencia con ellos es otra de esas áreas en las que siempre encuentro algo nuevo que descubrir.
              </p>

              <p>
                Y después están todas esas aficiones que alimentan la creatividad: las manualidades, la costura, la elaboración de velas y la exploración de tradiciones y conocimientos relacionados con el simbolismo y el misterio. Me gusta mantener la mente abierta, descubrir perspectivas diferentes y no perder nunca la curiosidad.
              </p>
            </div>
          </section>

          {/* Apartado 2: Una biblioteca que refleja mis inquietudes */}
          <section
            aria-labelledby="biblioteca-inquietudes-heading"
            className="mt-12 sm:mt-14 pt-10 sm:pt-12 border-t border-stone-200/85 max-w-[66ch]"
          >
            <h2
              id="biblioteca-inquietudes-heading"
              className="font-serif text-2xl sm:text-[28px] font-bold text-[#163a2b] tracking-tight leading-snug"
            >
              Una biblioteca que refleja mis inquietudes
            </h2>

            <div className="mt-6 space-y-5 text-[16px] sm:text-[17px] text-stone-700 leading-[1.8] font-sans">
              <p>
                Mis libros son el resultado de todos esos intereses. Cada publicación aborda un tema concreto y nace de la intención de reunir información, organizar conocimientos y convertirlos en contenidos que puedan resultar útiles para otras personas.
              </p>

              <p>
                No pretendo tener respuestas universales ni presentar soluciones mágicas. Creo que cada persona tiene sus circunstancias, sus necesidades y su propio camino. Por eso me gusta escribir de una manera cercana, clara y práctica, procurando que el lector encuentre información que pueda comprender, consultar y aprovechar.
              </p>

              <p>
                En esta biblioteca conviven temas tan diferentes como la alimentación, el cuidado corporal, las emociones, los animales, las recetas, los hábitos personales y la creatividad. No es una colección de temas elegidos al azar: es el reflejo de una curiosidad que nunca se ha limitado a una sola disciplina.
              </p>
            </div>
          </section>

          {/* Apartado 3: Mi manera de entender el aprendizaje */}
          <section
            aria-labelledby="entender-aprendizaje-heading"
            className="mt-12 sm:mt-14 pt-10 sm:pt-12 border-t border-stone-200/85 max-w-[66ch]"
          >
            <h2
              id="entender-aprendizaje-heading"
              className="font-serif text-2xl sm:text-[28px] font-bold text-[#163a2b] tracking-tight leading-snug"
            >
              Mi manera de entender el aprendizaje
            </h2>

            <div className="mt-6 space-y-5 text-[16px] sm:text-[17px] text-stone-700 leading-[1.8] font-sans">
              <p>
                Con el tiempo he aprendido que nunca dejamos de descubrir cosas nuevas. Que cambiar de opinión también es aprender, que equivocarse forma parte del proceso y que muchas veces los pequeños cambios cotidianos son los que terminan marcando una diferencia.
              </p>

              <p>
                Me gusta compartir lo que aprendo, despertar la curiosidad y acercar determinados conocimientos a quienes también desean explorar, mejorar sus hábitos o simplemente descubrir algo nuevo.
              </p>

              <p>
                Si has llegado hasta aquí, espero que encuentres entre mis publicaciones algún tema que conecte contigo, que te aporte una idea interesante o que te anime a emprender tu propio camino de aprendizaje.
              </p>

              <p>
                Porque siempre hay algo nuevo por descubrir.
              </p>
            </div>

            <p className="mt-8 font-serif text-lg sm:text-xl font-bold text-stone-900 tracking-tight">
              <strong>Victoria Maciass</strong>
            </p>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
};
