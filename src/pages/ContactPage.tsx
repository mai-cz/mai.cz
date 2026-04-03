import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import LayoutWrapper from '@/components/LayoutWrapper';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import { AtSign, Mail, Send, MapPin, Phone, Users, Briefcase, Linkedin, Youtube } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

// Define form schema
const formSchema = z.object({
  name: z.string().min(1, {
    message: 'Jméno je povinné'
  }),
  email: z.string().email({
    message: 'Neplatný email'
  }),
  subject: z.string().min(1, {
    message: 'Předmět je povinný'
  }),
  message: z.string().min(10, {
    message: 'Zpráva musí mít alespoň 10 znaků'
  })
});

type ContactFormValues = z.infer<typeof formSchema>;

const ContactPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Scroll to top on mount
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Initialize form
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: ''
    }
  });

  // Form submission handler
  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    try {
      // For now, we'll just simulate a successful submission
      // In a real app, you would send this to Supabase or an API
      await new Promise(resolve => setTimeout(resolve, 1000));

      // If you have a contact_messages table in Supabase:
      /*
      const { error } = await supabase
        .from('contact_messages')
        .insert({
          name: data.name,
          email: data.email,
          subject: data.subject,
          message: data.message,
          created_at: new Date().toISOString(),
        });
        
      if (error) throw error;
      */

      toast({
        title: 'Děkujeme za zprávu!',
        description: 'Brzy se vám ozveme.'
      });
      form.reset();
    } catch (error) {
      console.error('Error submitting form:', error);
      toast({
        title: 'Chyba',
        description: 'Nepodařilo se odeslat zprávu. Zkuste to prosím znovu.',
        variant: 'destructive'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <LayoutWrapper>
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-white via-gray-50/30 to-white dark:from-gray-950 dark:via-gray-900/30 dark:to-gray-950">
      <main className="flex-grow">
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-transparent">
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.024)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.024)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.024)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.024)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
          
          {/* Subtle radial gradient for depth */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.04),transparent_60%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.06),transparent_60%)]" />
          
          <div className="relative py-16 sm:py-20 md:py-24 z-10">
            <div className="container mx-auto px-4 sm:px-6 md:px-8 max-w-4xl">
              <div className="text-center space-y-6">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 shadow-sm border border-gray-200/50 dark:border-gray-800/50">
                  <span className="text-base">💬</span>
                  <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Kontakt</span>
                </div>
                
                {/* Title */}
                <h1 className="text-[2.25rem] sm:text-4xl md:text-5xl font-semibold text-gray-950 dark:text-white leading-[1.1] tracking-[-0.03em]">
                  Pojďme si promluvit
                </h1>
                
                {/* Subtitle */}
                <p className="text-[15px] sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed font-normal max-w-2xl mx-auto">
                  Máte otázky? Chcete spolupracovat? Napište nám a ozveme se vám co nejdříve.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Info Cards */}
        <div className="container mx-auto px-4 sm:px-6 md:px-8 pb-12 max-w-5xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-12">
            <div className="p-4 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg shadow-sm border border-gray-200/80 dark:border-gray-800/80">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center shadow-sm">
                  <Mail className="h-4 w-4 text-white dark:text-gray-900" />
                </div>
                <div>
                  <h3 className="text-[14px] font-medium text-gray-950 dark:text-white tracking-[-0.01em]">Email</h3>
                  <p className="text-[13px] text-gray-600 dark:text-gray-400">agent@mai.cz</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg shadow-sm border border-gray-200/80 dark:border-gray-800/80">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center shadow-sm">
                  <MapPin className="h-4 w-4 text-white dark:text-gray-900" />
                </div>
                <div>
                  <h3 className="text-[14px] font-medium text-gray-950 dark:text-white tracking-[-0.01em]">Adresa</h3>
                  <p className="text-[13px] text-gray-600 dark:text-gray-400">Praha, Česká republika</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* Contact Form */}
            <div className="w-full bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg shadow-sm border border-gray-200/80 dark:border-gray-800/80 p-6">
              <div className="mb-5">
                <h2 className="text-lg font-medium text-gray-950 dark:text-white mb-1.5 tracking-[-0.01em]">Napište nám</h2>
                <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                  Vyplňte formulář a my se vám co nejdříve ozveme
                </p>
              </div>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField 
                    control={form.control} 
                    name="name" 
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[13px] font-medium text-gray-700 dark:text-gray-300">Jméno</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Vaše jméno" 
                            className="h-9 rounded-lg border-gray-200 dark:border-gray-800 text-[13px]"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} 
                  />

                  <FormField 
                    control={form.control} 
                    name="email" 
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[13px] font-medium text-gray-700 dark:text-gray-300">Email</FormLabel>
                        <FormControl>
                          <Input 
                            className="h-9 rounded-lg border-gray-200 dark:border-gray-800 text-[13px]" 
                            placeholder="vas@email.cz" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} 
                  />

                  <FormField 
                    control={form.control} 
                    name="subject" 
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[13px] font-medium text-gray-700 dark:text-gray-300">Předmět</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Předmět zprávy" 
                            className="h-9 rounded-lg border-gray-200 dark:border-gray-800 text-[13px]"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} 
                  />

                  <FormField 
                    control={form.control} 
                    name="message" 
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[13px] font-medium text-gray-700 dark:text-gray-300">Zpráva</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Napište nám své dotazy nebo návrhy..." 
                            className="min-h-32 rounded-lg border-gray-200 dark:border-gray-800 text-[13px]" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} 
                  />

                  <Button 
                    type="submit" 
                    className="w-full h-9 bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 rounded-lg text-[13px] font-medium shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] hover:shadow-[0_2px_4px_0_rgba(0,0,0,0.1)] transition-all duration-200" 
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-3.5 w-3.5 border-2 border-white dark:border-gray-900 border-t-transparent rounded-full animate-spin mr-2" />
                        Odesílám...
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5 mr-2" />
                        Odeslat zprávu
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </div>

            {/* Sidebar Info */}
            <div className="space-y-4">
              {/* Collaboration */}
              <div className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg shadow-sm border border-gray-200/80 dark:border-gray-800/80 p-5">
                <h3 className="text-[15px] font-medium text-gray-950 dark:text-white mb-4 tracking-[-0.01em]">Spolupráce</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                      <Briefcase className="h-4 w-4 text-white dark:text-gray-900" />
                    </div>
                    <div>
                      <h4 className="text-[13px] font-medium text-gray-950 dark:text-white mb-1 tracking-[-0.01em]">Firemní spolupráce</h4>
                      <p className="text-[12px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                        Nabízíme řešení pro firmy všech velikostí. Integraci AI agentů i vývoj na míru.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                      <Users className="h-4 w-4 text-white dark:text-gray-900" />
                    </div>
                    <div>
                      <h4 className="text-[13px] font-medium text-gray-950 dark:text-white mb-1 tracking-[-0.01em]">Kariéra</h4>
                      <p className="text-[12px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                        Zajímá vás práce v oblasti AI? Napište nám nebo se podívejte na otevřené pozice.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg shadow-sm border border-gray-200/80 dark:border-gray-800/80 p-5">
                <h3 className="text-[15px] font-medium text-gray-950 dark:text-white mb-4 tracking-[-0.01em]">Sledujte nás</h3>
                
                <div className="flex flex-wrap gap-2.5">
                  <a 
                    href="https://www.linkedin.com/in/agentmai/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-[13px] font-medium text-gray-700 dark:text-gray-300"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                  <a 
                    href="https://www.youtube.com/@agentmai" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-[13px] font-medium text-gray-700 dark:text-gray-300"
                  >
                    <Youtube className="h-4 w-4" />
                    YouTube
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
    </LayoutWrapper>
  );
};

export default ContactPage;