import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Star, Quote, Download, TrendingUp, Users, Award } from 'lucide-react';

interface SocialProofSectionProps {
  onOpenEmailCapture: () => void;
}

const SocialProofSection = ({ onOpenEmailCapture }: SocialProofSectionProps) => {
  const testimonials = [
    {
      name: 'Maria Silva',
      role: 'Proprietária da Boutique Elegance',
      content: 'Aplicando as estratégias do e-book, consegui aumentar minhas vendas em 35% em apenas 2 meses. O conteúdo é muito prático e direto ao ponto.',
      rating: 5,
      initial: 'MS'
    },
    {
      name: 'João Santos',
      role: 'Fundador da TechRepair',
      content: 'Finalmente encontrei um material que fala a minha língua. Implementei o sistema de controle financeiro e já vejo a diferença no fluxo de caixa.',
      rating: 5,
      initial: 'JS'
    },
    {
      name: 'Ana Costa',
      role: 'CEO da Costa Consultoria',
      content: 'Como consultora, indico este e-book para todos os meus clientes. É um verdadeiro manual de sobrevivência para pequenos empresários.',
      rating: 5,
      initial: 'AC'
    }
  ];

  const stats = [
    {
      icon: Users,
      number: '2.500+',
      label: 'Empresários transformados'
    },
    {
      icon: TrendingUp,
      number: '40%',
      label: 'Aumento médio de receita'
    },
    {
      icon: Award,
      number: '4.9/5',
      label: 'Avaliação dos leitores'
    }
  ];

  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="h-8 w-8 text-primary-foreground" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-2">{stat.number}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Veja o que outros empresários estão dizendo
          </h2>
          <p className="text-xl text-muted-foreground">
            Mais de 2.500 pequenos empresários já transformaram seus negócios
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border shadow-card hover:shadow-elegant transition-all duration-300 bg-card">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  
                  <div className="relative">
                    <Quote className="h-8 w-8 text-primary absolute -top-2 -left-2 opacity-20" />
                    <p className="text-muted-foreground italic pl-6">
                      "{testimonial.content}"
                    </p>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Avatar>
                      <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                        {testimonial.initial}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-foreground">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Final CTA */}
        <div className="text-center space-y-6 bg-card rounded-2xl p-8 md:p-12 shadow-card">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground">
            Junte-se a milhares de empresários de sucesso
          </h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Não perca mais tempo tentando descobrir sozinho. Baixe agora seu e-book gratuito 
            e comece a transformar sua empresa hoje mesmo.
          </p>
          
          <Button 
            variant="hero" 
            size="lg"
            onClick={onOpenEmailCapture}
            className="text-lg px-12 py-6 h-auto shadow-elegant"
          >
            <Download className="mr-2 h-5 w-5" />
            Sim, Quero Meu E-book Gratuito
          </Button>
          
          <p className="text-sm text-muted-foreground">
            ✓ Download instantâneo ✓ Conteúdo exclusivo ✓ Zero spam
          </p>
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;