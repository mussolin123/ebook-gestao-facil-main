import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  TrendingUp, 
  Clock, 
  DollarSign, 
  Users, 
  BarChart3,
  Target
} from 'lucide-react';

interface BenefitsSectionProps {
  onOpenEmailCapture: () => void;
}

const BenefitsSection = ({ onOpenEmailCapture }: BenefitsSectionProps) => {
  const benefits = [
    {
      icon: TrendingUp,
      title: 'Aumente sua receita em até 40%',
      description: 'Estratégias comprovadas para otimizar processos e reduzir custos operacionais'
    },
    {
      icon: Clock,
      title: 'Economize 10+ horas por semana',
      description: 'Métodos de automação e organização que simplificam sua rotina de gestão'
    },
    {
      icon: DollarSign,
      title: 'Controle financeiro eficaz',
      description: 'Ferramentas práticas para fluxo de caixa, orçamento e análise de rentabilidade'
    },
    {
      icon: Users,
      title: 'Gestão de equipe simplificada',
      description: 'Técnicas para liderar, motivar e desenvolver sua equipe de forma eficiente'
    },
    {
      icon: BarChart3,
      title: 'Indicadores que importam',
      description: 'KPIs essenciais para monitorar e impulsionar o crescimento do seu negócio'
    },
    {
      icon: Target,
      title: 'Planejamento estratégico prático',
      description: 'Como definir metas claras e criar planos de ação que realmente funcionam'
    }
  ];


  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            O que você vai aprender neste e-book
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Conteúdo desenvolvido especificamente para pequenos empresários que querem 
            resultados práticos e imediatos
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <Card key={index} className="border-border shadow-card hover:shadow-elegant transition-all duration-300 bg-card">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                    <benefit.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BenefitsSection;