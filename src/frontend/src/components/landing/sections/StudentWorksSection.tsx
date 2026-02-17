import { useState } from 'react';
import StudentWorkLightbox from '../StudentWorkLightbox';

export default function StudentWorksSection() {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);

  const artworks = [
    {
      src: '/assets/generated/student-work-01.dim_1200x900.png',
      alt: 'Watercolor landscape painting by student',
      title: 'Watercolor Landscape'
    },
    {
      src: '/assets/generated/student-work-02.dim_1200x900.png',
      alt: 'Pastel drawing of flowers by student',
      title: 'Pastel Flowers'
    },
    {
      src: '/assets/generated/student-work-03.dim_1200x900.png',
      alt: 'Acrylic sunset painting by student',
      title: 'Acrylic Sunset'
    },
    {
      src: '/assets/generated/student-work-04.dim_1200x900.png',
      alt: 'Poster color animal illustration by student',
      title: 'Animal Portrait'
    },
    {
      src: '/assets/generated/student-work-05.dim_1200x900.png',
      alt: 'Mixed media abstract art by student',
      title: 'Abstract Mixed Media'
    },
    {
      src: '/assets/generated/student-work-06.dim_1200x900.png',
      alt: 'Oil painting still life by student',
      title: 'Still Life Study'
    }
  ];

  return (
    <section id="student-works" className="section-container bg-muted/30">
      <div className="text-center mb-12">
        <h2 className="section-title">
          Amazing <span className="text-primary">Student Artworks</span>
        </h2>
        <p className="section-subtitle">
          Explore the beautiful creations from our talented young artists around the world
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {artworks.map((artwork, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage({ src: artwork.src, alt: artwork.alt })}
            className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-primary/50"
          >
            <div className="aspect-[4/3] overflow-hidden bg-muted">
              <img
                src={artwork.src}
                alt={artwork.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white font-semibold text-lg">{artwork.title}</p>
                <p className="text-white/80 text-sm">Click to view larger</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <StudentWorkLightbox
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </section>
  );
}
