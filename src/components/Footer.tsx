import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-center">
          <p className="text-gray-400 mb-2">
            © 2024 Palukuru Asmitha. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-2">
            Made with <Heart size={16} className="text-red-500" fill="currentColor" /> and passion
          </p>
        </div>
      </div>
    </footer>
  );
}
