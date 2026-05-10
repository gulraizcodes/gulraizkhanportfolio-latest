import { logos } from "../../../../lib/images";

export const ClientsGrid = () => {
  return (
    <section className="py-16 w-full flex justify-center bg-white px-4 md:px-6 lg:px-8">
      <div className="w-full max-w-6xl mx-auto flex flex-col items-center">
        <h2 className="text-xl font-semibold text-gray-700 mb-8 text-center">
          Companies I’ve Worked With
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 place-items-center">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex items-center justify-center grayscale hover:grayscale-0 transition"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="h-auto max-h-6 object-contain mx-auto"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
