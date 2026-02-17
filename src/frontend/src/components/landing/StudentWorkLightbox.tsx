import {
  Dialog,
  DialogContent,
  DialogClose,
} from '@/components/ui/dialog';
import { X } from 'lucide-react';

interface StudentWorkLightboxProps {
  image: { src: string; alt: string } | null;
  onClose: () => void;
}

export default function StudentWorkLightbox({ image, onClose }: StudentWorkLightboxProps) {
  return (
    <Dialog open={!!image} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-5xl p-0 overflow-hidden bg-black/95 border-none">
        <DialogClose className="absolute right-4 top-4 z-50 rounded-full bg-white/10 p-2 hover:bg-white/20 transition-colors">
          <X className="h-6 w-6 text-white" />
          <span className="sr-only">Close</span>
        </DialogClose>
        {image && (
          <div className="relative w-full">
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-auto max-h-[85vh] object-contain"
            />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
