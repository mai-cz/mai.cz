import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50/40 via-white to-blue-100/50 dark:bg-gradient-to-br dark:from-gray-950 dark:via-gray-900 dark:to-blue-950/30">
      <Navbar />
      <main className="container px-4 py-12 mx-auto">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold mb-2 text-gray-900 dark:text-foreground">Kontakt</h1>
            <p className="text-gray-600 dark:text-muted-foreground max-w-2xl mx-auto">
              Máte dotaz nebo návrh na spolupráci? Neváhejte nás kontaktovat pomocí níže uvedeného formuláře nebo kontaktních údajů.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Card className="bg-white/90 backdrop-blur-sm border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="pt-6">
                <div className="flex items-center space-x-3">
                  <div className="rounded-full bg-blue-100 p-3">
                    <Mail className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Email</h3>
                    <p className="text-gray-600">agent@mai.cz</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="pt-6">
                <div className="flex items-center space-x-3">
                  <div className="rounded-full bg-green-100 p-3">
                    <MapPin className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Adresa</h3>
                    <p className="text-gray-600">Praha, Česká republika</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="pt-6">
                <div className="flex items-center space-x-3">
                  <div className="rounded-full bg-purple-100 p-3">
                    <Phone className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Telefon</h3>
                    <p className="text-gray-600">+420 771 110 568</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <Card className="w-full bg-white/95 backdrop-blur-sm border border-white/50 shadow-xl">
              <CardHeader>
                <CardTitle className="text-gray-900">Napište nám</CardTitle>
                <CardDescription className="text-gray-600">
                  Vyplňte formulář a my se vám co nejdříve ozveme.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField 
                      control={form.control} 
                      name="name" 
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-700">Jméno</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Vaše jméno" 
                              className="border-2 border-gray-200 focus:border-blue-500 focus:ring-blue-200"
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
                          <FormLabel className="text-gray-700">Email</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <AtSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                              <Input 
                                className="pl-10 border-2 border-gray-200 focus:border-blue-500 focus:ring-blue-200" 
                                placeholder="vas@email.cz" 
                                {...field} 
                              />
                            </div>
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
                          <FormLabel className="text-gray-700">Předmět</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Předmět zprávy" 
                              className="border-2 border-gray-200 focus:border-blue-500 focus:ring-blue-200"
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
                          <FormLabel className="text-gray-700">Zpráva</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Napište nám své dotazy nebo návrhy..." 
                              className="min-h-32 border-2 border-gray-200 focus:border-blue-500 focus:ring-blue-200" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} 
                    />

                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-200" 
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                          Odesílám...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          Odeslat zprávu
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>

            <div className="space-y-8">
              <Card className="bg-white/95 backdrop-blur-sm border border-white/50 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-gray-900">Spolupráce</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="rounded-full bg-blue-100 p-2 mt-1">
                      <Briefcase className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">Firemní spolupráce</h3>
                      <p className="text-gray-600 text-sm">
                        Nabízíme řešení pro firmy všech velikostí. Ať již potřebujete integraci AI asistentů do vašich procesů nebo vývoj na míru.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="rounded-full bg-green-100 p-2 mt-1">
                      <Users className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">Kariéra</h3>
                      <p className="text-gray-600 text-sm">
                        Zajímá vás práce v oblasti umělé inteligence? Podívejte se na naše otevřené pozice nebo nám napište.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/95 backdrop-blur-sm border border-white/50 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-gray-900">Sledujte nás</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-4">
                    <a 
                      href="https://www.linkedin.com/in/agentmai/" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
                    >
                      <Linkedin className="h-5 w-5 text-blue-600" />
                      <span className="text-gray-700">LinkedIn</span>
                    </a>
                    <a 
                      href="https://www.youtube.com/@agentmai" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md border border-gray-200 hover:border-red-300 hover:bg-red-50 transition-colors"
                    >
                      <Youtube className="h-5 w-5 text-red-600" />
                      <span className="text-gray-700">YouTube</span>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;