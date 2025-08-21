import React from 'react';
import { Button } from '@/components/ui/button';
import { Download, Star, Users } from 'lucide-react';
import ebookMockup from '@/assets/ebook-mockup.png';

interface HeroSectionProps {
  onOpenEmailCapture: () => void;
}

const HeroSection = ({ onOpenEmailCapture }: HeroSectionProps) => {
  return (
    <section className="min-h-screen bg-gradient-subtle flex items-center">
      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Transforme sua{' '}
                <span className="bg-gradient-hero bg-clip-text text-transparent">
                  Pequena Empresa
                </span>{' '}
                em um Negócio de Sucesso
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                Baixe agora o guia completo com estratégias práticas de gestão empresarial 
                que vão simplificar seus processos e acelerar seu crescimento.
              </p>
            </div>

            {/* Social Proof */}
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-1">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-muted-foreground">4.9/5</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">+2.500 downloads</span>
              </div>
            </div>

            {/* CTA Button */}
            <div className="space-y-3">
              <Button 
                variant="hero" 
                size="lg"
                onClick={onOpenEmailCapture}
                className="text-lg px-8 py-6 h-auto"
              >
                <Download className="mr-2 h-5 w-5" />
                Baixar E-book Gratuito
              </Button>
              <p className="text-sm text-muted-foreground">
                ✓ Download imediato • ✓ 100% Gratuito • ✓ Sem pegadinhas
              </p>
            </div>
          </div>

          {/* E-book Mockup */}
          <div className="relative">
            <div className="relative mx-auto max-w-lg">
              <img
                src={ebookMockup}
                alt="E-book: Gestão Empresarial Simplificada"
                className="w-full h-auto shadow-elegant rounded-lg transform hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute -top-4 -right-4 bg-success text-success-foreground px-4 py-2 rounded-full text-sm font-semibold shadow-success animate-pulse">
                GRATUITO
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;