import ScrollReveal from "../animations/ScrollReveal";
import CategoryReveal from "../animations/CategoryReveal";

const categories = [
  {
    title: "SAMBALPURI SAREES",
    number: "01",
    subtitle: "Ikat · Pasapalli · Bomkai · Sonepuri",
    button: "EXPLORE SAREES",
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=90",
    className: "md:col-span-7",
    height: "h-[580px] md:h-[700px]",
  },
  {
    title: "HANDLOOM WEAVES",
    number: "02",
    subtitle: "Kotpad · Dongria · Berhampuri · Habaspuri",
    button: "EXPLORE HANDLOOM",
    image:
      "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=1200&q=90",
    className: "md:col-span-5",
    height: "h-[580px] md:h-[700px]",
  },
  {
    title: "ODISHA JEWELRY",
    number: "03",
    subtitle: "Tarakasi · Filigree · Temple · Tribal",
    button: "EXPLORE JEWELRY",
    image:
      "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1600&q=90",
    className: "md:col-span-12",
    height: "h-[420px] md:h-[500px]",
  },
];

function Categories() {
  return (
    <section className="overflow-hidden bg-[#FFF8ED] px-5 py-24 md:px-10 md:py-36">
      {/* Heading */}
      <ScrollReveal>
        <div className="mx-auto mb-16 flex max-w-7xl flex-col justify-between gap-8 md:mb-24 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-xs font-medium tracking-[0.35em] text-[#941F29]">
              THE ABRUPA COLLECTION
            </p>

            <h2 className="max-w-2xl text-5xl font-light leading-[0.95] tracking-tight text-[#1C1512] md:text-7xl">
              DISCOVER ODISHA'S
              <br />
              <span className="italic">HANDCRAFTED LEGACY.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#674B3B] md:text-right">
            From Sambalpuri ikat to Tarakasi filigree — each piece carries
            generations of Odisha's artisanal mastery.
          </p>
        </div>
      </ScrollReveal>

      {/* Cards */}
      <CategoryReveal>
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-12 md:gap-7">
          {categories.map((category) => (
            <a
              key={category.title}
              href="#"
              className={`category-card group relative block overflow-hidden ${category.className} ${category.height}`}
            >
              {/* Image */}
              <img
                src={category.image}
                alt={category.title}
                className="category-image absolute inset-0 h-full w-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
              />

              {/* Premium Overlay with Sambalpuri accent */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1512]/85 via-[#1C1512]/30 to-transparent transition duration-700 group-hover:from-[#1C1512]/95" />

              {/* Top Number */}
              <div className="absolute left-6 top-6 flex items-center gap-3 text-white md:left-8 md:top-8">
                <span className="text-xs tracking-[0.25em]">
                  {category.number}
                </span>

                <div className="h-px w-10 bg-[#D4AF37]" />
              </div>

              {/* Content */}
              <div className="category-content absolute inset-x-0 bottom-0 p-6 text-white md:p-10">
                <p className="mb-4 text-[10px] tracking-[0.25em] text-[#D4AF37] md:text-xs">
                  {category.subtitle}
                </p>

                <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                  <h3 className="text-4xl font-light tracking-[0.12em] md:text-5xl">
                    {category.title}
                  </h3>

                  {/* Button */}
                  <span className="flex w-fit items-center gap-3 border-b border-white pb-2 text-[10px] tracking-[0.22em] transition-all duration-300 group-hover:gap-6 md:text-xs">
                    {category.button}

                    <span className="text-lg leading-none text-[#D4AF37]">
                      →
                    </span>
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </CategoryReveal>
    </section>
  );
}

export default Categories;