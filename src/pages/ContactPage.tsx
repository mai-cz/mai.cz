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
import { AtSign, Mail, Send, MapPin, Phone, Users, Briefcase, Linkedin, Youtube, Building2, Copy, Check, FileText } from 'lucide-react';
import { Helmet } from 'react-helmet';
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
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Scroll to top on mount
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    toast({
      title: 'Zkopírováno do schránky',
      description: text
    });
    setTimeout(() => {
      setCopiedField(null);
    }, 2000);
  };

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
    <>
      <Helmet>
        <title>Kontakt & Fakturační údaje | Mai Digital s.r.o. – MAI.cz</title>
        <meta 
          name="description" 
          content="Oficiální kontakt a fakturační údaje provozovatele AI platformy MAI.cz. Mai Digital s.r.o., IČO: 23980851, DIČ: CZ23980851, sídlo Školská 660/3, Nové Město, 110 00 Praha 1." 
        />
        <link rel="canonical" href="https://www.mai.cz/kontakt" />
        <meta property="og:title" content="Kontakt & Fakturační údaje | Mai Digital s.r.o. – MAI.cz" />
        <meta property="og:description" content="Oficiální kontakt a fakturační údaje provozovatele AI platformy MAI.cz. Mai Digital s.r.o., IČO: 23980851, DIČ: CZ23980851, sídlo Školská 660/3, Praha 1." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.mai.cz/kontakt" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "ContactPage",
                "@id": "https://mai.cz/kontakt#webpage",
                "name": "Kontakt – Mai Digital s.r.o.",
                "url": "https://www.mai.cz/kontakt",
                "mainEntity": {
                  "@id": "https://mai.cz/#organization"
                }
              },
              {
                "@type": "Organization",
                "@id": "https://mai.cz/#organization",
                "name": "Mai Digital s.r.o.",
                "legalName": "Mai Digital s.r.o.",
                "alternateName": ["MAI", "Mai.cz", "Agent Mai"],
                "taxID": "23980851",
                "vatID": "CZ23980851",
                "url": "https://www.mai.cz",
                "email": "agent@mai.cz",
                "foundingDate": "2025-11-22",
                "founder": {
                  "@id": "https://mai.cz/#founder"
                },
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "Školská 660/3",
                  "addressLocality": "Nové Město (Praha 1)",
                  "postalCode": "110 00",
                  "addressCountry": "CZ"
                },
                "contactPoint": [
                  {
                    "@type": "ContactPoint",
                    "contactType": "customer service",
                    "email": "agent@mai.cz",
                    "availableLanguage": ["Czech", "English"]
                  }
                ],
                "sameAs": [
                  "https://www.linkedin.com/in/agentmai/",
                  "https://www.youtube.com/@agentmai",
                  "https://www.prodejomat.cz",
                  "https://licencex.cz"
                ],
                "brand": [
                  {
                    "@type": "Brand",
                    "name": "MAI.cz",
                    "url": "https://www.mai.cz"
                  },
                  {
                    "@type": "Brand",
                    "name": "Prodejomat.cz",
                    "url": "https://www.prodejomat.cz"
                  },
                  {
                    "@type": "Brand",
                    "name": "LicenceX.cz",
                    "url": "https://licencex.cz"
                  }
                ],
                "owns": [
                  {
                    "@type": "Product",
                    "name": "Prodejomat.cz",
                    "url": "https://www.prodejomat.cz"
                  },
                  {
                    "@type": "Product",
                    "name": "LicenceX.cz",
                    "url": "https://licencex.cz"
                  }
                ]
              },
              {
                "@type": "Person",
                "@id": "https://mai.cz/#founder",
                "name": "Ing. Mai Duc Anh",
                "givenName": "Duc Anh",
                "familyName": "Mai",
                "honorificPrefix": "Ing.",
                "alternateName": ["Mai Duc Anh", "Agent Mai"],
                "jobTitle": "Zakladatel",
                "url": "https://www.mai.cz/kontakt",
                "worksFor": {
                  "@id": "https://mai.cz/#organization"
                },
                "sameAs": [
                  "https://www.linkedin.com/in/agentmai/",
                  "https://www.youtube.com/@agentmai"
                ]
              }
            ]
          })}
        </script>
      </Helmet>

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
                      <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Kontakt & Informace</span>
                    </div>
                    
                    {/* Title */}
                    <h1 className="text-[2.25rem] sm:text-4xl md:text-5xl font-semibold text-gray-950 dark:text-white leading-[1.1] tracking-[-0.03em]">
                      Pojďme si promluvit
                    </h1>
                    
                    {/* Subtitle */}
                    <p className="text-[15px] sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed font-normal max-w-2xl mx-auto">
                      Máte otázky? Chcete spolupracovat nebo hledáte fakturační údaje? Napište nám a ozveme se vám co nejdříve.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Info Cards */}
            <div className="container mx-auto px-4 sm:px-6 md:px-8 pb-12 max-w-5xl">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-10">
                {/* Email card */}
                <div className="p-4 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-xl shadow-sm border border-gray-200/80 dark:border-gray-800/80 transition-all hover:border-gray-300 dark:hover:border-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center shadow-sm shrink-0">
                      <Mail className="h-4 w-4 text-white dark:text-gray-900" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[13px] font-medium text-gray-500 dark:text-gray-400">Email & podpora</h3>
                      <a href="mailto:agent@mai.cz" className="text-[14px] font-medium text-gray-950 dark:text-white hover:underline truncate block">
                        agent@mai.cz
                      </a>
                      <p className="text-[12px] text-gray-500 dark:text-gray-400">Odpovídáme v pracovní dny</p>
                    </div>
                  </div>
                </div>

                {/* Company card */}
                <div className="p-4 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-xl shadow-sm border border-gray-200/80 dark:border-gray-800/80 transition-all hover:border-gray-300 dark:hover:border-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center shadow-sm shrink-0">
                      <Building2 className="h-4 w-4 text-white dark:text-gray-900" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[13px] font-medium text-gray-500 dark:text-gray-400">Provozovatel platformy</h3>
                      <p className="text-[14px] font-medium text-gray-950 dark:text-white truncate">
                        Mai Digital s.r.o.
                      </p>
                      <p className="text-[12px] text-gray-500 dark:text-gray-400">
                        IČO: 23980851 · DIČ: CZ23980851
                      </p>
                    </div>
                  </div>
                </div>

                {/* Address card */}
                <div className="p-4 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-xl shadow-sm border border-gray-200/80 dark:border-gray-800/80 transition-all hover:border-gray-300 dark:hover:border-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center shadow-sm shrink-0">
                      <MapPin className="h-4 w-4 text-white dark:text-gray-900" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[13px] font-medium text-gray-500 dark:text-gray-400">Sídlo společnosti</h3>
                      <p className="text-[14px] font-medium text-gray-950 dark:text-white truncate">
                        Školská 660/3, Praha 1
                      </p>
                      <p className="text-[12px] text-gray-500 dark:text-gray-400">
                        110 00 Praha – Nové Město
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                {/* Contact Form */}
                <div className="w-full bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-xl shadow-sm border border-gray-200/80 dark:border-gray-800/80 p-6">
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
                  {/* Billing & Company Details Card */}
                  <div 
                    itemScope 
                    itemType="https://schema.org/Organization"
                    className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-xl shadow-sm border border-gray-200/80 dark:border-gray-800/80 p-5"
                  >
                    <div className="flex items-center gap-2.5 mb-4">
                      <div className="w-8 h-8 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                        <FileText className="h-4 w-4 text-white dark:text-gray-900" />
                      </div>
                      <div>
                        <h3 className="text-[15px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                          Fakturační a firemní údaje
                        </h3>
                        <p className="text-[11px] text-gray-500 dark:text-gray-400">Oficiální identifikační údaje společnosti</p>
                      </div>
                    </div>

                    <div className="space-y-2 text-[13px]">
                      <div className="flex items-center justify-between py-1.5 border-b border-gray-100 dark:border-gray-800/60">
                        <span className="text-gray-500 dark:text-gray-400">Název firmy</span>
                        <span itemProp="legalName" className="font-medium text-gray-950 dark:text-white text-right">
                          Mai Digital s.r.o.
                        </span>
                      </div>

                      <div className="flex items-center justify-between py-1.5 border-b border-gray-100 dark:border-gray-800/60">
                        <span className="text-gray-500 dark:text-gray-400">IČO</span>
                        <div className="flex items-center gap-1.5">
                          <span itemProp="taxID" className="font-mono font-medium text-gray-950 dark:text-white">23980851</span>
                          <button
                            type="button"
                            onClick={() => copyToClipboard('23980851', 'ico')}
                            className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
                            title="Kopírovat IČO"
                            aria-label="Kopírovat IČO"
                          >
                            {copiedField === 'ico' ? (
                              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between py-1.5 border-b border-gray-100 dark:border-gray-800/60">
                        <div className="flex items-center gap-1.5">
                          <span className="text-gray-500 dark:text-gray-400">DIČ</span>
                          <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 font-medium">Plátce DPH</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span itemProp="vatID" className="font-mono font-medium text-gray-950 dark:text-white">CZ23980851</span>
                          <button
                            type="button"
                            onClick={() => copyToClipboard('CZ23980851', 'dic')}
                            className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
                            title="Kopírovat DIČ"
                            aria-label="Kopírovat DIČ"
                          >
                            {copiedField === 'dic' ? (
                              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between py-1.5 border-b border-gray-100 dark:border-gray-800/60">
                        <span className="text-gray-500 dark:text-gray-400">Datová schránka</span>
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono font-medium text-gray-950 dark:text-white">z9qz4rx</span>
                          <button
                            type="button"
                            onClick={() => copyToClipboard('z9qz4rx', 'ds')}
                            className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
                            title="Kopírovat ID datové schránky"
                            aria-label="Kopírovat ID datové schránky"
                          >
                            {copiedField === 'ds' ? (
                              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="py-1.5 border-b border-gray-100 dark:border-gray-800/60" itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
                        <span className="text-gray-500 dark:text-gray-400 block mb-0.5 text-xs">Sídlo společnosti</span>
                        <span className="text-gray-950 dark:text-white font-medium block">
                          <span itemProp="streetAddress">Školská 660/3</span>, <span itemProp="addressLocality">Nové Město (Praha 1)</span>, <span itemProp="postalCode">110 00</span> <span itemProp="addressCountry">Praha</span>
                        </span>
                      </div>

                      <div className="flex items-center justify-between py-1.5 border-b border-gray-100 dark:border-gray-800/60">
                        <span className="text-gray-500 dark:text-gray-400">Projekty</span>
                        <div className="flex items-center gap-1.5 text-right font-medium text-gray-950 dark:text-white">
                          <a
                            href="https://www.prodejomat.cz"
                            target="_blank"
                            rel="noopener noreferrer"
                            itemProp="sameAs"
                            className="hover:underline"
                          >
                            Prodejomat.cz
                          </a>
                          <span className="text-gray-300 dark:text-gray-700">·</span>
                          <a
                            href="https://licencex.cz"
                            target="_blank"
                            rel="noopener noreferrer"
                            itemProp="sameAs"
                            className="hover:underline"
                          >
                            LicenceX.cz
                          </a>
                        </div>
                      </div>

                      <div className="pt-2 text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed space-y-1">
                        <meta itemProp="founder" content="Ing. Mai Duc Anh" />
                        <p>
                          Společnost s ručením omezeným zapsaná v OR vedeném Městským soudem v Praze, oddíl C, vložka 436190.
                        </p>
                        <p className="text-[10px] text-gray-400 dark:text-gray-500">
                          Základní kapitál: 1 000 Kč · Založeno: 22. 11. 2025
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Collaboration */}
                  <div className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-xl shadow-sm border border-gray-200/80 dark:border-gray-800/80 p-5">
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

                  {/* Social Links & Founder */}
                  <div
                    itemScope
                    itemType="https://schema.org/Person"
                    className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-xl shadow-sm border border-gray-200/80 dark:border-gray-800/80 p-5"
                  >
                    <div className="mb-3.5">
                      <h3 className="text-[15px] font-medium text-gray-950 dark:text-white tracking-[-0.01em]">Sledujte nás</h3>
                      <p className="text-[12px] text-gray-500 dark:text-gray-400 mt-1">
                        Zakladatel:{' '}
                        <span itemProp="name" className="text-gray-700 dark:text-gray-300 font-medium">
                          Ing. Mai Duc Anh
                        </span>
                      </p>
                      <meta itemProp="alternateName" content="Agent Mai" />
                      <meta itemProp="jobTitle" content="Zakladatel" />
                      <link itemProp="url" href="https://www.mai.cz/kontakt" />
                    </div>
                    
                    <div className="flex flex-wrap gap-2.5">
                      <a 
                        href="https://www.linkedin.com/in/agentmai/" 
                        target="_blank" 
                        rel="noopener noreferrer me"
                        itemProp="sameAs"
                        aria-label="LinkedIn – Ing. Mai Duc Anh"
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-[13px] font-medium text-gray-700 dark:text-gray-300"
                      >
                        <Linkedin className="h-4 w-4" />
                        LinkedIn
                      </a>
                      <a 
                        href="https://www.youtube.com/@agentmai" 
                        target="_blank" 
                        rel="noopener noreferrer me"
                        itemProp="sameAs"
                        aria-label="YouTube – Ing. Mai Duc Anh (@agentmai)"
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
    </>
  );
};

export default ContactPage;