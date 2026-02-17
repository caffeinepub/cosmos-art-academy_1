import { Card, CardContent } from '@/components/ui/card';
import { 
  Lightbulb, 
  Brain, 
  Puzzle, 
  Heart, 
  Sparkles, 
  Users, 
  HandHeart, 
  Eye 
} from 'lucide-react';

export default function BenefitsSection() {
  const benefits = [
    {
      icon: Lightbulb,
      title: 'Improves their Creativity',
      description: 'Unlock imagination through artistic expression'
    },
    {
      icon: Brain,
      title: 'Enriches their Memory',
      description: 'Strengthen cognitive skills and retention'
    },
    {
      icon: Puzzle,
      title: 'Enhances their Problem-Solving Skills',
      description: 'Develop critical thinking through art'
    },
    {
      icon: Heart,
      title: 'Generates More Positive Emotions',
      description: 'Foster joy and emotional well-being'
    },
    {
      icon: Sparkles,
      title: 'Releases their Hidden Expressions',
      description: 'Give voice to inner thoughts and feelings'
    },
    {
      icon: HandHeart,
      title: 'Expands their Emotional Intelligence',
      description: 'Build empathy and self-awareness'
    },
    {
      icon: Users,
      title: 'Multiplies their Willingness to Participate',
      description: 'Boost confidence and engagement'
    },
    {
      icon: Eye,
      title: 'Increases their Observation Capabilities',
      description: 'Sharpen attention to detail and awareness'
    }
  ];

  return (
    <section id="benefits" className="section-container bg-muted/30">
      <div className="text-center mb-12">
        <h2 className="section-title">
          Benefits of Joining Our{' '}
          <span className="text-primary">Online Art Class</span> 🎨
        </h2>
        <p className="section-subtitle">
          Discover how art education transforms your child's development and future success
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {benefits.map((benefit, index) => {
          const Icon = benefit.icon;
          return (
            <Card 
              key={index} 
              className="border-2 hover:border-primary/50 hover:shadow-warm transition-all duration-300 group"
            >
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
