import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Quote } from 'lucide-react';

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Parent',
      quote: 'My daughter has blossomed since joining Cosmos Art Academy. Her confidence and creativity have grown tremendously. The teacher is patient, encouraging, and truly gifted!',
      location: 'Mumbai, India'
    },
    {
      name: 'Sarah Johnson',
      role: 'Parent',
      quote: 'The online classes are so well-structured and engaging. My son looks forward to every session. We\'ve seen remarkable improvement in his artistic skills and attention to detail.',
      location: 'London, UK'
    },
    {
      name: 'Aarav (Age 9)',
      role: 'Student',
      quote: 'I love learning new art techniques! My teacher makes every class fun and I get to paint with so many different colors. I made a beautiful sunset painting that my parents framed!',
      location: 'Delhi, India'
    },
    {
      name: 'Emily Chen',
      role: 'Parent',
      quote: 'Finding quality art education online was challenging until we discovered Cosmos Art Academy. The personalized attention and professional guidance are exceptional.',
      location: 'California, USA'
    },
    {
      name: 'Zara (Age 11)',
      role: 'Student',
      quote: 'Art class is the best part of my week! I learned watercolor, pastels, and even oil painting. My teacher helps me express my ideas and I feel like a real artist now.',
      location: 'Stockholm, Sweden'
    },
    {
      name: 'Rajesh Kumar',
      role: 'Parent',
      quote: 'The teacher\'s credentials and experience really show in every lesson. My child has developed not just artistic skills but also patience, focus, and creative problem-solving abilities.',
      location: 'Bangalore, India'
    }
  ];

  return (
    <section id="testimonials" className="section-container">
      <div className="text-center mb-12">
        <h2 className="section-title">
          What <span className="text-primary">Parents & Students</span> Say
        </h2>
        <p className="section-subtitle">
          Real experiences from our global community of young artists and their families
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <Card key={index} className="relative hover:shadow-warm transition-shadow duration-300">
            <CardContent className="pt-6">
              <Quote className="w-8 h-8 text-primary/20 mb-4" />
              <p className="text-muted-foreground mb-6 italic">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
                <Badge 
                  variant={testimonial.role === 'Parent' ? 'default' : 'secondary'}
                  className="shrink-0"
                >
                  {testimonial.role}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
