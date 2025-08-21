import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import HeroSection from '@/components/HeroSection';
import BenefitsSection from '@/components/BenefitsSection';
import SocialProofSection from '@/components/SocialProofSection';
import EmailCapture from '@/components/EmailCapture';

const Index = () => {
  const [isEmailCaptureOpen, setIsEmailCaptureOpen] = useState(false);

  const openEmailCapture = () => setIsEmailCaptureOpen(true);
  const closeEmailCapture = () => setIsEmailCaptureOpen(false);

  return (
    <>
      <Helmet>
        <title>E-book Gratuito: Gestão Empresarial Simplificada para Pequenas Empresas</title>
        <meta 
          name="description" 
          content="Baixe grátis o guia completo de gestão empresarial para pequenas empresas. Estratégias práticas para aumentar receita, otimizar processos e acelerar crescimento." 
        />
        <meta name="keywords" content="gestão empresarial, pequenas empresas, ebook gratuito, estratégias de negócio, crescimento empresarial" />
        <meta name="author" content="Gestão Empresarial Simplificada" />
        
        {/* Open Graph */}
        <meta property="og:title" content="E-book Gratuito: Gestão Empresarial Simplificada" />
        <meta property="og:description" content="Transforme sua pequena empresa em um negócio de sucesso com estratégias práticas comprovadas." />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="E-book Gratuito: Gestão Empresarial Simplificada" />
        <meta name="twitter:description" content="Baixe grátis o guia completo para pequenas empresas." />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": "Gestão Empresarial Simplificada: O Guia Essencial para Pequenas Empresas",
            "description": "E-book gratuito com estratégias práticas de gestão empresarial para pequenas empresas",
            "brand": {
              "@type": "Brand",
              "name": "Gestão Empresarial Simplificada"
            },
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "BRL",
              "availability": "https://schema.org/InStock"
            }
          })}
        </script>
      </Helmet>

      <main className="min-h-screen">
        <HeroSection onOpenEmailCapture={openEmailCapture} />
        <BenefitsSection onOpenEmailCapture={openEmailCapture} />
        <SocialProofSection onOpenEmailCapture={openEmailCapture} />
        
        <EmailCapture 
          isOpen={isEmailCaptureOpen}
          onClose={closeEmailCapture}
        />
      </main>
    </>
  );
};

export default Index;
