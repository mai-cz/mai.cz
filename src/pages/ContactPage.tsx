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
  name: z.string().min(1, { message: 'Jméno je povinné' }),
  email: z.string().email({ message: 'Neplatný email' }),
  subject: z.string().min(1, { message: 'Předmět je povinný' }),
  message: z.string().min(10, { message: 'Zpráva musí mít alespoň 10 znaků' }),
});

type ContactFormValues = z.infer<typeof formSchema>;

const ContactPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Initialize form
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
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
        description: 'Brzy se vám ozveme.',
      });
      
      form.reset();
    } catch (error) {
      console.error('Error submitting form:', error);
      toast({
        title: 'Chyba',
        description: 'Nepodařilo se odeslat zprávu. Zkuste to prosím znovu.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="container px-4 py-12 mx-auto">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold mb-2">Kontakt</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Máte dotaz nebo návrh na spolupráci? Neváhejte nás kontaktovat pomocí níže uvedeného formuláře nebo kontaktních údajů.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center space-x-3">
                  <div className="rounded-full bg-agent-purple/10 p-3">
                    <Mail className="h-5 w-5 text-agent-purple" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Email</h3>
                    <p className="text-gray-600">info@agent-mai.cz</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center space-x-3">
                  <div className="rounded-full bg-agent-blue/10 p-3">
                    <MapPin className="h-5 w-5 text-agent-blue" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Adresa</h3>
                    <p className="text-gray-600">Praha, Česká republika</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center space-x-3">
                  <div className="rounded-full bg-agent-orange/10 p-3">
                    <Phone className="h-5 w-5 text-agent-orange" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Telefon</h3>
                    <p className="text-gray-600">+420 123 456 789</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Napište nám</CardTitle>
                <CardDescription>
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
                          <FormLabel>Jméno</FormLabel>
                          <FormControl>
                            <Input placeholder="Vaše jméno" {...field} />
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
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <AtSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                              <Input className="pl-10" placeholder="vas@email.cz" {...field} />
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
                          <FormLabel>Předmět</FormLabel>
                          <FormControl>
                            <Input placeholder="Předmět zprávy" {...field} />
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
                          <FormLabel>Zpráva</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Napište nám své dotazy nebo návrhy..." 
                              className="min-h-32" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      variant="gradient"
                      className="w-full"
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
              <Card>
                <CardHeader>
                  <CardTitle>Spolupráce</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="rounded-full bg-agent-purple/10 p-2 mt-1">
                      <Briefcase className="h-4 w-4 text-agent-purple" />
                    </div>
                    <div>
                      <h3 className="font-medium">Firemní spolupráce</h3>
                      <p className="text-gray-600 text-sm">
                        Nabízíme řešení pro firmy všech velikostí. Ať již potřebujete integraci AI asistentů do vašich procesů nebo vývoj na míru.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="rounded-full bg-agent-blue/10 p-2 mt-1">
                      <Users className="h-4 w-4 text-agent-blue" />
                    </div>
                    <div>
                      <h3 className="font-medium">Kariéra</h3>
                      <p className="text-gray-600 text-sm">
                        Zajímá vás práce v oblasti umělé inteligence? Podívejte se na naše otevřené pozice nebo nám napište.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Sledujte nás</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-4">
                    <a 
                      href="https://www.linkedin.com/in/mai-b05975108/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md border border-gray-200 hover:bg-gray-50 transition-colors"
                    >
                      <Linkedin className="h-5 w-5 text-blue-600" />
                      <span>LinkedIn</span>
                    </a>
                    <a 
                      href="https://www.youtube.com/@agentmai" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md border border-gray-200 hover:bg-gray-50 transition-colors"
                    >
                      <Youtube className="h-5 w-5 text-red-600" />
                      <span>YouTube</span>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default ContactPage;
