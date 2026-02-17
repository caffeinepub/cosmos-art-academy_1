import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, ArrowRight } from 'lucide-react';

interface BottomCtaSectionProps {
  onBookClick: () => void;
}

export default function BottomCtaSection({ onBookClick }: BottomCtaSectionProps) {
  return (
    <section className="section-container">
      <Card className="relative overflow-hidden border-2 shadow-warm bg-gradient-to-br from-primary/5 via-background to-accent/5">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -z-10" />
        
        <CardContent className="py-16 px-6 sm:px-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-medium text-sm mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Limited Spots Available</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display mb-6">
            Ready to Start Your Child's{' '}
            <span className="text-primary">Creative Journey?</span>
          </h2>
          
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Book a free demo class today and discover how art can transform your child's confidence, 
            creativity, and cognitive development.
          </p>

          <Button onClick={onBookClick} size="lg" className="text-lg shadow-warm group">
            Book Your Free Demo Class Now
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>

          <p className="text-sm text-muted-foreground mt-6">
            No credit card required • Personalized attention • Expert guidance
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
