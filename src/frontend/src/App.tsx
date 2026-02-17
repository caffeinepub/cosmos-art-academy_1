import { useState } from 'react';
import HeaderNav from './components/landing/HeaderNav';
import HeroSection from './components/landing/sections/HeroSection';
import BenefitsSection from './components/landing/sections/BenefitsSection';
import TestimonialsSection from './components/landing/sections/TestimonialsSection';
import StudentWorksSection from './components/landing/sections/StudentWorksSection';
import TeacherQualificationsSection from './components/landing/sections/TeacherQualificationsSection';
import ExistingStudentsSection from './components/landing/sections/ExistingStudentsSection';
import BottomCtaSection from './components/landing/sections/BottomCtaSection';
import ContactSection from './components/landing/sections/ContactSection';
import BookDemoDialog from './components/booking/BookDemoDialog';
import { Toaster } from '@/components/ui/sonner';

function App() {
  const [isBookingDialogOpen, setIsBookingDialogOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <HeaderNav onBookClick={() => setIsBookingDialogOpen(true)} />
      
      <main>
        <HeroSection onBookClick={() => setIsBookingDialogOpen(true)} />
        <BenefitsSection />
        <TestimonialsSection />
        <StudentWorksSection />
        <TeacherQualificationsSection />
        <ExistingStudentsSection />
        <BottomCtaSection onBookClick={() => setIsBookingDialogOpen(true)} />
        <ContactSection />
      </main>

      <footer className="bg-muted/30 border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Cosmos Art Academy. Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'cosmos-art-academy'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>

      <BookDemoDialog open={isBookingDialogOpen} onOpenChange={setIsBookingDialogOpen} />
      <Toaster />
    </div>
  );
}

export default App;
