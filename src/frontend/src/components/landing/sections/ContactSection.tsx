import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Phone, Instagram } from 'lucide-react';
import { SiInstagram } from 'react-icons/si';

export default function ContactSection() {
  return (
    <section id="contact" className="section-container">
      <div className="text-center mb-12">
        <h2 className="section-title">
          Get in <span className="text-primary">Touch</span>
        </h2>
        <p className="section-subtitle">
          Have questions? We'd love to hear from you. Reach out through any of these channels.
        </p>
      </div>

      <div className="max-w-4xl mx-auto grid sm:grid-cols-3 gap-6">
        {/* Email */}
        <Card className="border-2 hover:border-primary/50 hover:shadow-warm transition-all duration-300">
          <CardContent className="pt-6 text-center">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Mail className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Email</h3>
            <Button
              variant="link"
              className="text-muted-foreground hover:text-primary p-0 h-auto"
              asChild
            >
              <a href="mailto:cosmos.artacademy@gmail.com" className="break-all">
                cosmos.artacademy@gmail.com
              </a>
            </Button>
          </CardContent>
        </Card>

        {/* WhatsApp */}
        <Card className="border-2 hover:border-primary/50 hover:shadow-warm transition-all duration-300">
          <CardContent className="pt-6 text-center">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
              <Phone className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-semibold mb-2">WhatsApp</h3>
            <Button
              variant="link"
              className="text-muted-foreground hover:text-accent p-0 h-auto"
              asChild
            >
              <a
                href="https://wa.me/919434979784"
                target="_blank"
                rel="noopener noreferrer"
              >
                +91 9434979784
              </a>
            </Button>
          </CardContent>
        </Card>

        {/* Instagram */}
        <Card className="border-2 hover:border-primary/50 hover:shadow-warm transition-all duration-300">
          <CardContent className="pt-6 text-center">
            <div className="w-12 h-12 rounded-xl bg-secondary/30 flex items-center justify-center mx-auto mb-4">
              <SiInstagram className="w-6 h-6 text-secondary-foreground" />
            </div>
            <h3 className="font-semibold mb-2">Instagram</h3>
            <Button
              variant="link"
              className="text-muted-foreground hover:text-secondary-foreground p-0 h-auto"
              asChild
            >
              <a
                href="https://www.instagram.com/cosmos.artacademy"
                target="_blank"
                rel="noopener noreferrer"
              >
                @cosmos.artacademy
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
