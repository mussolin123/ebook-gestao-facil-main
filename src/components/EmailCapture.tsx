import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Mail, Phone, CheckCircle } from 'lucide-react';

interface EmailCaptureProps {
  isOpen: boolean;
  onClose: () => void;
}

const EmailCapture = ({ isOpen, onClose }: EmailCaptureProps) => {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string) => {
    const phoneRegex = /^[\d\s\(\)\-\+]{10,}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateEmail(email)) {
      toast({
        variant: "destructive",
        title: "E-mail inválido",
        description: "Por favor, insira um e-mail válido."
      });
      return;
    }

    if (!validatePhone(phone)) {
      toast({
        variant: "destructive", 
        title: "Telefone inválido",
        description: "Por favor, insira um telefone válido (mínimo 10 dígitos)."
      });
      return;
    }

    setIsLoading(true);
    
    // Simular envio do e-mail
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      toast({
        title: "Sucesso!",
        description: "Seu e-book foi enviado para seu e-mail."
      });
    }, 2000);
  };

  const resetForm = () => {
    setEmail('');
    setPhone('');
    setIsSubmitted(false);
    onClose();
  };

  if (isSubmitted) {
    return (
      <Dialog open={isOpen} onOpenChange={resetForm}>
        <DialogContent className="sm:max-w-md bg-gradient-subtle border-0 shadow-card">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-center justify-center text-success">
              <CheckCircle className="h-6 w-6" />
              E-book Enviado!
            </DialogTitle>
          </DialogHeader>
          <div className="text-center py-6">
            <p className="text-muted-foreground mb-4">
              Verifique sua caixa de entrada (e spam) para baixar seu e-book gratuito.
            </p>
            <Button variant="success" onClick={resetForm} className="w-full">
              Fechar
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-gradient-subtle border-0 shadow-card">
        <DialogHeader>
          <DialogTitle className="text-center text-foreground">
            Receba seu E-book Gratuito
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium">E-mail</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 border-border focus:ring-primary"
                required
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-sm font-medium">Telefone/WhatsApp</Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="phone"
                type="tel"
                placeholder="(11) 99999-9999"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="pl-10 border-border focus:ring-primary"
                required
              />
            </div>
          </div>

          <Button 
            type="submit" 
            variant="hero" 
            className="w-full" 
            disabled={isLoading}
            size="lg"
          >
            {isLoading ? 'Enviando...' : 'Quero Meu E-book Gratuito'}
          </Button>
          
          <p className="text-xs text-muted-foreground text-center">
            Seus dados estão seguros. Não enviamos spam.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EmailCapture;