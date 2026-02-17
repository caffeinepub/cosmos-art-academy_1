import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { useActor } from '@/hooks/useActor';
import { validateBookingForm } from '@/lib/bookingValidation';

interface BookDemoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function BookDemoDialog({ open, onOpenChange }: BookDemoDialogProps) {
  const { actor } = useActor();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    parentName: '',
    email: '',
    phone: '',
    childAge: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validation = validateBookingForm(formData);
    if (!validation.isValid) {
      toast.error(validation.error);
      return;
    }

    if (!actor) {
      toast.error('Unable to connect to the service. Please try again.');
      return;
    }

    setIsSubmitting(true);

    try {
      const contactInfo = formData.email || formData.phone;
      const preferredTime = formData.message || 'No specific time mentioned';
      
      await actor.createBookingRequest(
        formData.parentName,
        contactInfo,
        preferredTime
      );

      setIsSuccess(true);
      toast.success('Demo class booked successfully!');
      
      // Reset form after 2 seconds and close dialog
      setTimeout(() => {
        setFormData({
          parentName: '',
          email: '',
          phone: '',
          childAge: '',
          message: ''
        });
        setIsSuccess(false);
        onOpenChange(false);
      }, 2000);
    } catch (error) {
      console.error('Booking error:', error);
      toast.error('Failed to book demo class. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display">Book Your Free Demo Class</DialogTitle>
          <DialogDescription>
            Fill in your details and we'll get back to you to schedule your child's first art class!
          </DialogDescription>
        </DialogHeader>

        {isSuccess ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="w-16 h-16 text-accent mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Booking Successful!</h3>
            <p className="text-muted-foreground">
              We'll contact you soon to schedule your free demo class.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="parentName">
                Parent/Guardian Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="parentName"
                placeholder="Enter your name"
                value={formData.parentName}
                onChange={(e) => handleChange('parentName', e.target.value)}
                required
                disabled={isSubmitting}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">
                Email <span className="text-muted-foreground text-sm">(Email or Phone required)</span>
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                disabled={isSubmitting}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">
                Phone Number <span className="text-muted-foreground text-sm">(Email or Phone required)</span>
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+91 9876543210"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                disabled={isSubmitting}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="childAge">
                Child's Age <span className="text-muted-foreground text-sm">(Optional)</span>
              </Label>
              <Input
                id="childAge"
                type="text"
                placeholder="e.g., 8 years"
                value={formData.childAge}
                onChange={(e) => handleChange('childAge', e.target.value)}
                disabled={isSubmitting}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">
                Message / Preferred Time <span className="text-muted-foreground text-sm">(Optional)</span>
              </Label>
              <Textarea
                id="message"
                placeholder="Any specific requirements or preferred time for the demo class..."
                value={formData.message}
                onChange={(e) => handleChange('message', e.target.value)}
                disabled={isSubmitting}
                rows={3}
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isSubmitting}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="flex-1"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Booking...
                  </>
                ) : (
                  'Book Demo Class'
                )}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
