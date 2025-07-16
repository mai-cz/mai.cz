import React from 'react';
import { Input } from '../../ui/input';
import { Textarea } from '../../ui/textarea';
import { Label } from '../../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';

interface FormData {
  [key: string]: string | boolean | File;
}

interface PodnikatelFormFieldsProps {
  type: string;
  formData: FormData;
  handleInputChange: (field: string, value: string | boolean | File) => void;
}

export const PodnikatelFormFields: React.FC<PodnikatelFormFieldsProps> = ({
  type,
  formData,
  handleInputChange,
}) => {
  // Společné CSS třídy pro témata
  const commonThemeClasses = {
    headingPrimary: 'text-slate-900 dark:text-slate-100',
  };

  switch (type) {
    case 'business-plany':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="typ_planu" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ business plánu <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.typ_planu as string || ''} onValueChange={(value) => handleInputChange('typ_planu', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký typ business plánu vytváříte" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="startup">Startup plán</SelectItem>
                <SelectItem value="internal">Interní plán</SelectItem>
                <SelectItem value="investor">Plán pro investory</SelectItem>
                <SelectItem value="loan">Plán pro banku/úvěr</SelectItem>
                <SelectItem value="strategic">Strategický plán</SelectItem>
                <SelectItem value="operational">Operační plán</SelectItem>
                <SelectItem value="expansion">Expanzní plán</SelectItem>
                <SelectItem value="acquisition">Akvizice/fúze</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="odvětví" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Odvětví <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.odvětví as string || ''} onValueChange={(value) => handleInputChange('odvětví', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="V jakém odvětví podnikáte" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tech">Technologie/IT</SelectItem>
                <SelectItem value="ecommerce">E-commerce</SelectItem>
                <SelectItem value="healthcare">Zdravotnictví</SelectItem>
                <SelectItem value="finance">Finance/FinTech</SelectItem>
                <SelectItem value="education">Vzdělávání/EdTech</SelectItem>
                <SelectItem value="retail">Maloobchod</SelectItem>
                <SelectItem value="manufacturing">Výroba</SelectItem>
                <SelectItem value="services">Služby</SelectItem>
                <SelectItem value="food">Potravinářství</SelectItem>
                <SelectItem value="real_estate">Nemovitosti</SelectItem>
                <SelectItem value="other">Jiné odvětví</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="název_projektu" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Název projektu/firmy <span className="text-red-500">*</span>
            </Label>
            <Input
              id="název_projektu"
              placeholder="Název vašeho projektu nebo firmy"
              value={formData.název_projektu as string || ''}
              onChange={(e) => handleInputChange('název_projektu', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="popis_projektu" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Popis projektu <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="popis_projektu"
              placeholder="Stručný popis vašeho business modelu a hlavní činnosti..."
              value={formData.popis_projektu as string || ''}
              onChange={(e) => handleInputChange('popis_projektu', e.target.value)}
              rows={4}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="cílová_skupina" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Cílová skupina <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="cílová_skupina"
              placeholder="Kdo jsou vaši zákazníci, jejich potřeby a bolesti..."
              value={formData.cílová_skupina as string || ''}
              onChange={(e) => handleInputChange('cílová_skupina', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="konkurence" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Konkurence
            </Label>
            <Textarea
              id="konkurence"
              placeholder="Hlavní konkurenti a vaše výhody proti nim..."
              value={formData.konkurence as string || ''}
              onChange={(e) => handleInputChange('konkurence', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="investice_požadovaná" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Požadovaná investice
            </Label>
            <Input
              id="investice_požadovaná"
              placeholder="2 miliony Kč nebo detailní rozpis"
              value={formData.investice_požadovaná as string || ''}
              onChange={(e) => handleInputChange('investice_požadovaná', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="časový_horizont" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Časový horizont <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.časový_horizont as string || ''} onValueChange={(value) => handleInputChange('časový_horizont', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Na jaké období plánujete" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1_year">1 rok</SelectItem>
                <SelectItem value="2_years">2 roky</SelectItem>
                <SelectItem value="3_years">3 roky</SelectItem>
                <SelectItem value="5_years">5 let</SelectItem>
                <SelectItem value="longer">Déle než 5 let</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'investor-pitche':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="typ_pitche" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ pitche <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.typ_pitche as string || ''} onValueChange={(value) => handleInputChange('typ_pitche', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký typ pitche připravujete" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="elevator">Elevator pitch (30 sekund)</SelectItem>
                <SelectItem value="demo_day">Demo Day (3-5 minut)</SelectItem>
                <SelectItem value="investor_meeting">Investor meeting (10-15 minut)</SelectItem>
                <SelectItem value="detailed_presentation">Detailní prezentace (30+ minut)</SelectItem>
                <SelectItem value="written_pitch">Písemný pitch</SelectItem>
                <SelectItem value="video_pitch">Video pitch</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="fáze_startupu" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Fáze startupu <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.fáze_startupu as string || ''} onValueChange={(value) => handleInputChange('fáze_startupu', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="V jaké fázi je váš startup" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="idea">Nápad (Idea stage)</SelectItem>
                <SelectItem value="pre_seed">Pre-seed</SelectItem>
                <SelectItem value="seed">Seed</SelectItem>
                <SelectItem value="series_a">Series A</SelectItem>
                <SelectItem value="series_b">Series B</SelectItem>
                <SelectItem value="growth">Growth stage</SelectItem>
                <SelectItem value="established">Etablovaná firma</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="název_startupu" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Název startupu <span className="text-red-500">*</span>
            </Label>
            <Input
              id="název_startupu"
              placeholder="Název vašeho startupu"
              value={formData.název_startupu as string || ''}
              onChange={(e) => handleInputChange('název_startupu', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="problém_řešení" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Problém a řešení <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="problém_řešení"
              placeholder="Jaký problém řešíte a jak..."
              value={formData.problém_řešení as string || ''}
              onChange={(e) => handleInputChange('problém_řešení', e.target.value)}
              rows={4}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="velikost_trhu" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Velikost trhu
            </Label>
            <Textarea
              id="velikost_trhu"
              placeholder="TAM, SAM, SOM - velikost trhu a příležitosti..."
              value={formData.velikost_trhu as string || ''}
              onChange={(e) => handleInputChange('velikost_trhu', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="trakce_metriky" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Trakce a klíčové metriky
            </Label>
            <Textarea
              id="trakce_metriky"
              placeholder="Růst uživatelů, revenue, MRR, LTV/CAC..."
              value={formData.trakce_metriky as string || ''}
              onChange={(e) => handleInputChange('trakce_metriky', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="fundraising_cíl" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Fundraising cíl <span className="text-red-500">*</span>
            </Label>
            <Input
              id="fundraising_cíl"
              placeholder="Kolik kapitálu hledáte (např. 5M Kč)"
              value={formData.fundraising_cíl as string || ''}
              onChange={(e) => handleInputChange('fundraising_cíl', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="typ_investora" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ investora <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.typ_investora as string || ''} onValueChange={(value) => handleInputChange('typ_investora', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Komu pitch prezentujete" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="angel">Angel investoři</SelectItem>
                <SelectItem value="vc_fund">VC fond</SelectItem>
                <SelectItem value="corporate_vc">Corporate VC</SelectItem>
                <SelectItem value="accelerator">Akcelerátor</SelectItem>
                <SelectItem value="incubator">Inkubátor</SelectItem>
                <SelectItem value="government">Státní podpora</SelectItem>
                <SelectItem value="crowdfunding">Crowdfunding</SelectItem>
                <SelectItem value="bank">Banka</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'financni-analyzy':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="typ_analyzy" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ analýzy <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.typ_analyzy as string || ''} onValueChange={(value) => handleInputChange('typ_analyzy', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký typ finanční analýzy potřebujete" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="profitability">Analýza ziskovosti</SelectItem>
                <SelectItem value="cash_flow">Cash flow analýza</SelectItem>
                <SelectItem value="break_even">Break-even analýza</SelectItem>
                <SelectItem value="investment_roi">ROI analýza investic</SelectItem>
                <SelectItem value="market_analysis">Analýza trhu</SelectItem>
                <SelectItem value="cost_analysis">Analýza nákladů</SelectItem>
                <SelectItem value="budget_planning">Rozpočtové plánování</SelectItem>
                <SelectItem value="valuation">Ocenění firmy</SelectItem>
                <SelectItem value="risk_analysis">Riziková analýza</SelectItem>
                <SelectItem value="scenario_analysis">Scénářová analýza</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="účel_analýzy" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Účel analýzy <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.účel_analýzy as string || ''} onValueChange={(value) => handleInputChange('účel_analýzy', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="K čemu analýzu použijete" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="investor_pitch">Prezentace investorům</SelectItem>
                <SelectItem value="loan_application">Žádost o úvěr</SelectItem>
                <SelectItem value="strategic_planning">Strategické plánování</SelectItem>
                <SelectItem value="performance_review">Hodnocení výkonnosti</SelectItem>
                <SelectItem value="budget_approval">Schválení rozpočtu</SelectItem>
                <SelectItem value="partnership">Partnerství/Joint venture</SelectItem>
                <SelectItem value="acquisition">Akvizice/prodej</SelectItem>
                <SelectItem value="internal_review">Interní analýza</SelectItem>
                <SelectItem value="grant_application">Žádost o grant</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="název_firmy" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Název firmy <span className="text-red-500">*</span>
            </Label>
            <Input
              id="název_firmy"
              placeholder="Název vaší firmy nebo projektu"
              value={formData.název_firmy as string || ''}
              onChange={(e) => handleInputChange('název_firmy', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="odvětví" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Odvětví <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.odvětví as string || ''} onValueChange={(value) => handleInputChange('odvětví', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="V jakém odvětví působíte" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tech">Technologie/Software</SelectItem>
                <SelectItem value="ecommerce">E-commerce</SelectItem>
                <SelectItem value="manufacturing">Výroba</SelectItem>
                <SelectItem value="services">Služby</SelectItem>
                <SelectItem value="retail">Maloobchod</SelectItem>
                <SelectItem value="healthcare">Zdravotnictví</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
                <SelectItem value="real_estate">Nemovitosti</SelectItem>
                <SelectItem value="agriculture">Zemědělství</SelectItem>
                <SelectItem value="hospitality">Pohostinství</SelectItem>
                <SelectItem value="other">Jiné odvětví</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="velikost_firmy" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Velikost firmy <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.velikost_firmy as string || ''} onValueChange={(value) => handleInputChange('velikost_firmy', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Velikost vaší firmy" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="startup">Startup (0-10 zaměstnanců)</SelectItem>
                <SelectItem value="small">Malá firma (11-50)</SelectItem>
                <SelectItem value="medium">Střední firma (51-250)</SelectItem>
                <SelectItem value="large">Velká firma (250+)</SelectItem>
                <SelectItem value="enterprise">Korporace (1000+)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="časové_období" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Časové období <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.časové_období as string || ''} onValueChange={(value) => handleInputChange('časové_období', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Na jaké období analýzu děláte" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="monthly">Měsíční analýza</SelectItem>
                <SelectItem value="quarterly">Čtvrtletní analýza</SelectItem>
                <SelectItem value="yearly">Roční analýza</SelectItem>
                <SelectItem value="multi_year">Víceletá projekce</SelectItem>
                <SelectItem value="historical">Historická analýza</SelectItem>
                <SelectItem value="forecast">Prognóza</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="klíčové_metriky" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Klíčové metriky
            </Label>
            <Textarea
              id="klíčové_metriky"
              placeholder="Revenue, EBITDA, CAC, LTV, burn rate..."
              value={formData.klíčové_metriky as string || ''}
              onChange={(e) => handleInputChange('klíčové_metriky', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
        </div>
      );

    case 'marketing-strategie':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="typ_strategie" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ strategie <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.typ_strategie as string || ''} onValueChange={(value) => handleInputChange('typ_strategie', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký typ marketingové strategie vytváříte" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="complete_strategy">Kompletní marketingová strategie</SelectItem>
                <SelectItem value="digital_marketing">Digitální marketing</SelectItem>
                <SelectItem value="content_marketing">Content marketing</SelectItem>
                <SelectItem value="social_media">Social media strategie</SelectItem>
                <SelectItem value="product_launch">Launch strategie produktu</SelectItem>
                <SelectItem value="brand_awareness">Budování povědomí o značce</SelectItem>
                <SelectItem value="lead_generation">Lead generation</SelectItem>
                <SelectItem value="customer_retention">Retence zákazníků</SelectItem>
                <SelectItem value="growth_hacking">Growth hacking</SelectItem>
                <SelectItem value="b2b_marketing">B2B marketing</SelectItem>
                <SelectItem value="b2c_marketing">B2C marketing</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="fáze_business" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Fáze podnikání <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.fáze_business as string || ''} onValueChange={(value) => handleInputChange('fáze_business', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="V jaké fázi je váš business" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pre_launch">Před spuštěním</SelectItem>
                <SelectItem value="startup">Startup</SelectItem>
                <SelectItem value="growth">Růstová fáze</SelectItem>
                <SelectItem value="established">Etablovaná firma</SelectItem>
                <SelectItem value="expansion">Expanze na nové trhy</SelectItem>
                <SelectItem value="pivot">Změna business modelu</SelectItem>
                <SelectItem value="rebranding">Rebranding</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="název_produktu" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Název produktu/služby <span className="text-red-500">*</span>
            </Label>
            <Input
              id="název_produktu"
              placeholder="Název vašeho produktu nebo služby"
              value={formData.název_produktu as string || ''}
              onChange={(e) => handleInputChange('název_produktu', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="popis_produktu" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Popis produktu/služby <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="popis_produktu"
              placeholder="Detailní popis toho, co nabízíte..."
              value={formData.popis_produktu as string || ''}
              onChange={(e) => handleInputChange('popis_produktu', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="cílová_skupina" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Cílová skupina <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="cílová_skupina"
              placeholder="Kdo jsou vaši ideální zákazníci - demografie, chování, potřeby..."
              value={formData.cílová_skupina as string || ''}
              onChange={(e) => handleInputChange('cílová_skupina', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="rozpočet" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Marketingový rozpočet <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.rozpočet as string || ''} onValueChange={(value) => handleInputChange('rozpočet', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký je váš marketingový rozpočet" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="minimal">Minimální (do 50K Kč/měsíc)</SelectItem>
                <SelectItem value="small">Malý (50-200K Kč/měsíc)</SelectItem>
                <SelectItem value="medium">Střední (200K-1M Kč/měsíc)</SelectItem>
                <SelectItem value="large">Velký (1M+ Kč/měsíc)</SelectItem>
                <SelectItem value="unlimited">Neomezený</SelectItem>
                <SelectItem value="flexible">Flexibilní dle výsledků</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="časový_rámec" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Časový rámec <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.časový_rámec as string || ''} onValueChange={(value) => handleInputChange('časový_rámec', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Na jaké období strategii plánujete" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3_months">3 měsíce</SelectItem>
                <SelectItem value="6_months">6 měsíců</SelectItem>
                <SelectItem value="1_year">1 rok</SelectItem>
                <SelectItem value="2_years">2 roky</SelectItem>
                <SelectItem value="3_years">3+ roky</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'team-komunikace':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="typ_komunikace" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ komunikace <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.typ_komunikace as string || ''} onValueChange={(value) => handleInputChange('typ_komunikace', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký typ team komunikace potřebujete" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="team_update">Team update</SelectItem>
                <SelectItem value="project_kickoff">Project kickoff</SelectItem>
                <SelectItem value="milestone_announcement">Oznámení milníku</SelectItem>
                <SelectItem value="change_management">Change management</SelectItem>
                <SelectItem value="performance_feedback">Performance feedback</SelectItem>
                <SelectItem value="conflict_resolution">Řešení konfliktů</SelectItem>
                <SelectItem value="strategy_alignment">Strategy alignment</SelectItem>
                <SelectItem value="company_announcement">Company announcement</SelectItem>
                <SelectItem value="team_building">Team building</SelectItem>
                <SelectItem value="crisis_communication">Krizová komunikace</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="velikost_týmu" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Velikost týmu <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.velikost_týmu as string || ''} onValueChange={(value) => handleInputChange('velikost_týmu', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jak velký je váš tým" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="small">Malý tým (2-5 lidí)</SelectItem>
                <SelectItem value="medium">Střední tým (6-15 lidí)</SelectItem>
                <SelectItem value="large">Velký tým (16-50 lidí)</SelectItem>
                <SelectItem value="department">Oddělení (50+ lidí)</SelectItem>
                <SelectItem value="company">Celá firma</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="typ_týmu" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ týmu <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.typ_týmu as string || ''} onValueChange={(value) => handleInputChange('typ_týmu', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký typ týmu" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="development">Vývojový tým</SelectItem>
                <SelectItem value="marketing">Marketing tým</SelectItem>
                <SelectItem value="sales">Sales tým</SelectItem>
                <SelectItem value="customer_support">Customer support</SelectItem>
                <SelectItem value="leadership">Leadership tým</SelectItem>
                <SelectItem value="cross_functional">Cross-functional tým</SelectItem>
                <SelectItem value="remote">Remote tým</SelectItem>
                <SelectItem value="mixed">Smíšený tým</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="kontext_situace" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Kontext situace <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="kontext_situace"
              placeholder="Popište aktuální situaci, změny nebo důvod komunikace..."
              value={formData.kontext_situace as string || ''}
              onChange={(e) => handleInputChange('kontext_situace', e.target.value)}
              rows={4}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="cíle_komunikace" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Cíle komunikace <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="cíle_komunikace"
              placeholder="Čeho chcete komunikací dosáhnout..."
              value={formData.cíle_komunikace as string || ''}
              onChange={(e) => handleInputChange('cíle_komunikace', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="urgentnost" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Urgentnost <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.urgentnost as string || ''} onValueChange={(value) => handleInputChange('urgentnost', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jak urgentní je komunikace" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Nízká priorita</SelectItem>
                <SelectItem value="normal">Standardní</SelectItem>
                <SelectItem value="high">Vysoká priorita</SelectItem>
                <SelectItem value="urgent">Urgentní</SelectItem>
                <SelectItem value="critical">Kritická</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="komunikační_styl" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Komunikační styl <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.komunikační_styl as string || ''} onValueChange={(value) => handleInputChange('komunikační_styl', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký styl komunikace preferujete" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="formal">Formální</SelectItem>
                <SelectItem value="casual">Neformální</SelectItem>
                <SelectItem value="direct">Přímý</SelectItem>
                <SelectItem value="collaborative">Kolaborativní</SelectItem>
                <SelectItem value="motivational">Motivační</SelectItem>
                <SelectItem value="transparent">Transparentní</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    default:
      return null;
  }
}; 