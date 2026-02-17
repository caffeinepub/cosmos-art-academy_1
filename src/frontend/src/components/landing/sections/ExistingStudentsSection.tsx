import { Card, CardContent } from '@/components/ui/card';
import { Globe, MapPin } from 'lucide-react';

export default function ExistingStudentsSection() {
  const locations = [
    { country: 'India', flag: '🇮🇳' },
    { country: 'USA', flag: '🇺🇸' },
    { country: 'UK', flag: '🇬🇧' },
    { country: 'Sweden', flag: '🇸🇪' },
    { country: 'Australia', flag: '🇦🇺' }
  ];

  return (
    <section id="existing-students" className="section-container bg-muted/30">
      <div className="text-center mb-12">
        <h2 className="section-title">
          Our <span className="text-primary">Global Community</span>
        </h2>
        <p className="section-subtitle">
          Students from around the world trust Cosmos Art Academy for quality art education
        </p>
      </div>

      <Card className="max-w-3xl mx-auto border-2 shadow-warm">
        <CardContent className="pt-8">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Globe className="w-8 h-8 text-primary" />
            <h3 className="text-2xl font-semibold font-display">Existing Students</h3>
          </div>
          
          <p className="text-center text-lg text-muted-foreground mb-8">
            Across India and abroad (USA, UK, Sweden, Australia)
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {locations.map((location, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-4 py-3 bg-background rounded-xl border-2 border-border hover:border-primary/50 transition-colors"
              >
                <span className="text-3xl">{location.flag}</span>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium">{location.country}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
