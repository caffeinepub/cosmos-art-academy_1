import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, GraduationCap, Users, Palette } from 'lucide-react';

export default function TeacherQualificationsSection() {
  const awards = [
    { year: '2018', title: 'Best Art Teacher' },
    { year: '2019', title: 'Active Art Teacher' },
    { year: '2023', title: 'Best Art Teacher' }
  ];

  const mediums = [
    'Pastels',
    'Watercolour',
    'Poster Colour',
    'Acrylic',
    'Oil',
    'Mixed Media'
  ];

  return (
    <section id="teacher" className="section-container">
      <div className="text-center mb-12">
        <h2 className="section-title">
          Meet Your <span className="text-primary">Expert Teacher</span>
        </h2>
        <p className="section-subtitle">
          Award-winning professional with over a decade of experience nurturing young artists
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <Card className="border-2 shadow-warm">
          <CardHeader>
            <CardTitle className="text-2xl sm:text-3xl font-display text-center">
              Professional Art Educator
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Introduction */}
            <p className="text-lg text-muted-foreground leading-relaxed">
              I am a professional Art teacher in a highly reputed school, affiliated to CBSE, 
              having more than <span className="font-semibold text-foreground">10 years of teaching experience</span> to 
              kids and adults in different mediums and techniques.
            </p>

            {/* Awards */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-primary font-semibold">
                <Award className="w-5 h-5" />
                <h3>Awards & Recognition</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {awards.map((award, index) => (
                  <Badge key={index} variant="secondary" className="text-sm py-1.5 px-3">
                    {award.title} ({award.year})
                  </Badge>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-accent font-semibold">
                <GraduationCap className="w-5 h-5" />
                <h3>Education</h3>
              </div>
              <p className="text-muted-foreground">
                <span className="font-semibold text-foreground">Bachelor of Fine Arts (BFA)</span>
                <br />
                Rabindra Bharati University, Kolkata, India
              </p>
            </div>

            {/* Mediums & Techniques */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-primary font-semibold">
                <Palette className="w-5 h-5" />
                <h3>Mediums & Techniques</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {mediums.map((medium, index) => (
                  <Badge key={index} className="text-sm py-1.5 px-3">
                    {medium}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-accent font-semibold">
                <Users className="w-5 h-5" />
                <h3>Global Teaching Experience</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                I have taught <span className="font-semibold text-foreground">thousands of students</span> (kids and adults) 
                offline and online across the globe. I encourage my students in every lesson to experiment and learn 
                through a practical method conceived to develop gradually their skills and achieve their goals in a 
                <span className="font-semibold text-foreground"> friendly environment</span>.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
