import React from 'react';
import { Input } from '../../ui/input';
import { Textarea } from '../../ui/textarea';
import { Label } from '../../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';

interface FormData {
  [key: string]: string | boolean | File;
}

interface FreelancerFormFieldsProps {
  type: string;
  formData: FormData;
  handleInputChange: (field: string, value: string | boolean | File) => void;
}

export const FreelancerFormFields: React.FC<FreelancerFormFieldsProps> = ({
  type,
  formData,
  handleInputChange,
}) => {
  // Společné CSS třídy pro témata
  const commonThemeClasses = {
    headingPrimary: 'text-slate-900 dark:text-slate-100',
  };

  switch (type) {
    case 'project-proposal':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="proposalType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ návrhu <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.proposalType as string || ''} onValueChange={(value) => handleInputChange('proposalType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký typ projektového návrhu" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="web_development">Vývoj webových aplikací</SelectItem>
                <SelectItem value="mobile_development">Mobilní aplikace</SelectItem>
                <SelectItem value="graphic_design">Grafický design</SelectItem>
                <SelectItem value="content_writing">Copywriting a content</SelectItem>
                <SelectItem value="marketing">Digitální marketing</SelectItem>
                <SelectItem value="consulting">Konzultace a poradenství</SelectItem>
                <SelectItem value="data_analysis">Analýza dat</SelectItem>
                <SelectItem value="ui_ux_design">UI/UX design</SelectItem>
                <SelectItem value="seo_sem">SEO/SEM optimalizace</SelectItem>
                <SelectItem value="other">Jiný projekt</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="clientInfo" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Informace o klientovi <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="clientInfo"
              placeholder="Název firmy, velikost, odvětví, kontaktní osoba..."
              value={formData.clientInfo as string || ''}
              onChange={(e) => handleInputChange('clientInfo', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="projectDescription" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Popis projektu <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="projectDescription"
              placeholder="Detailní popis toho, co má být vytvořeno nebo řešeno..."
              value={formData.projectDescription as string || ''}
              onChange={(e) => handleInputChange('projectDescription', e.target.value)}
              rows={4}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="projectScope" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Rozsah projektu <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="projectScope"
              placeholder="Konkrétní dodávky, funkcionality, milníky..."
              value={formData.projectScope as string || ''}
              onChange={(e) => handleInputChange('projectScope', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="timeline" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Časový harmonogram <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="timeline"
              placeholder="Předpokládaná doba realizace, klíčové termíny, fáze projektu..."
              value={formData.timeline as string || ''}
              onChange={(e) => handleInputChange('timeline', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="pricing" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Cenová nabídka <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="pricing"
              placeholder="Celková cena, rozpis nákladů, platební podmínky..."
              value={formData.pricing as string || ''}
              onChange={(e) => handleInputChange('pricing', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="experience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Relevantní zkušenosti
            </Label>
            <Textarea
              id="experience"
              placeholder="Podobné projekty, reference, certifikace..."
              value={formData.experience as string || ''}
              onChange={(e) => handleInputChange('experience', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
        </div>
      );

    case 'freelancer-communication':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="communicationType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ komunikace <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.communicationType as string || ''} onValueChange={(value) => handleInputChange('communicationType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký typ zprávy posíláte" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="project_update">Aktualizace projektu</SelectItem>
                <SelectItem value="milestone_delivery">Dodání milníku</SelectItem>
                <SelectItem value="change_request">Požadavek na změnu</SelectItem>
                <SelectItem value="problem_resolution">Řešení problému</SelectItem>
                <SelectItem value="payment_reminder">Připomenutí platby</SelectItem>
                <SelectItem value="project_completion">Dokončení projektu</SelectItem>
                <SelectItem value="feedback_request">Žádost o feedback</SelectItem>
                <SelectItem value="delay_notification">Oznámení zpoždění</SelectItem>
                <SelectItem value="additional_work">Nabídka další práce</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="projectStage" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Fáze projektu <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.projectStage as string || ''} onValueChange={(value) => handleInputChange('projectStage', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="V jaké fázi je projekt" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="discovery">Objevování/analýza</SelectItem>
                <SelectItem value="planning">Plánování</SelectItem>
                <SelectItem value="design">Design/návrh</SelectItem>
                <SelectItem value="development">Vývoj/realizace</SelectItem>
                <SelectItem value="testing">Testování</SelectItem>
                <SelectItem value="delivery">Dodání</SelectItem>
                <SelectItem value="maintenance">Údržba</SelectItem>
                <SelectItem value="finished">Dokončený</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="projectDetails" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Detaily projektu <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="projectDetails"
              placeholder="Název projektu, klíčové informace, referenční číslo..."
              value={formData.projectDetails as string || ''}
              onChange={(e) => handleInputChange('projectDetails', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="specificMessage" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Specifické sdělení
            </Label>
            <Textarea
              id="specificMessage"
              placeholder="Co konkrétně chcete klientovi sdělit..."
              value={formData.specificMessage as string || ''}
              onChange={(e) => handleInputChange('specificMessage', e.target.value)}
              rows={4}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="urgency" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Naléhavost
            </Label>
            <Select value={formData.urgency as string || ''} onValueChange={(value) => handleInputChange('urgency', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jak urgentní je zpráva" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Nízká priorita</SelectItem>
                <SelectItem value="normal">Standardní</SelectItem>
                <SelectItem value="high">Vysoká priorita</SelectItem>
                <SelectItem value="urgent">Urgentní</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="communicationStyle" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Styl komunikace
            </Label>
            <Select value={formData.communicationStyle as string || ''} onValueChange={(value) => handleInputChange('communicationStyle', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký styl komunikace použít" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="professional">Profesionální</SelectItem>
                <SelectItem value="friendly">Přátelský</SelectItem>
                <SelectItem value="direct">Přímý a stručný</SelectItem>
                <SelectItem value="detailed">Detailní vysvětlení</SelectItem>
                <SelectItem value="casual">Neformální</SelectItem>
                <SelectItem value="formal">Formální</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'time-estimation':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="projectType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ projektu <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.projectType as string || ''} onValueChange={(value) => handleInputChange('projectType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký typ projektu odhadujete" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="web_development">Vývoj webu</SelectItem>
                <SelectItem value="mobile_app">Mobilní aplikace</SelectItem>
                <SelectItem value="design_project">Design projekt</SelectItem>
                <SelectItem value="content_creation">Tvorba obsahu</SelectItem>
                <SelectItem value="consulting">Konzultace</SelectItem>
                <SelectItem value="marketing_campaign">Marketingová kampaň</SelectItem>
                <SelectItem value="data_analysis">Analýza dat</SelectItem>
                <SelectItem value="other">Jiný projekt</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="projectComplexity" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Složitost projektu <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.projectComplexity as string || ''} onValueChange={(value) => handleInputChange('projectComplexity', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jak složitý je projekt" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="simple">Jednoduchý</SelectItem>
                <SelectItem value="moderate">Středně složitý</SelectItem>
                <SelectItem value="complex">Složitý</SelectItem>
                <SelectItem value="very_complex">Velmi složitý</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="projectScope" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Rozsah projektu <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="projectScope"
              placeholder="Detailní popis funkcí, features, deliverables..."
              value={formData.projectScope as string || ''}
              onChange={(e) => handleInputChange('projectScope', e.target.value)}
              rows={4}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="technologies" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Technologie a nástroje
            </Label>
            <Textarea
              id="technologies"
              placeholder="Jaké technologie, frameworky, nástroje budete používat..."
              value={formData.technologies as string || ''}
              onChange={(e) => handleInputChange('technologies', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="experienceLevel" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Vaše zkušenosti <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.experienceLevel as string || ''} onValueChange={(value) => handleInputChange('experienceLevel', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vaše úroveň zkušeností s tímto typem projektu" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">Začátečník</SelectItem>
                <SelectItem value="intermediate">Pokročilý</SelectItem>
                <SelectItem value="expert">Expert</SelectItem>
                <SelectItem value="specialist">Specialista</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="deadlineConstraints" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Časová omezení <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.deadlineConstraints as string || ''} onValueChange={(value) => handleInputChange('deadlineConstraints', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jak flexibilní jsou termíny" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="flexible">Flexibilní termíny</SelectItem>
                <SelectItem value="preferred">Preferovaný termín</SelectItem>
                <SelectItem value="fixed">Pevný deadline</SelectItem>
                <SelectItem value="urgent">Urgentní (rush job)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'invoicing-communication':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="invoiceType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ faktury <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.invoiceType as string || ''} onValueChange={(value) => handleInputChange('invoiceType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký typ faktury/zprávy" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="invoice_delivery">Dodání faktury</SelectItem>
                <SelectItem value="payment_reminder">Upomínka platby</SelectItem>
                <SelectItem value="overdue_notice">Oznámení o prodlení</SelectItem>
                <SelectItem value="payment_confirmation">Potvrzení platby</SelectItem>
                <SelectItem value="advance_invoice">Zálohová faktura</SelectItem>
                <SelectItem value="final_invoice">Konečná faktura</SelectItem>
                <SelectItem value="credit_note">Dobropis</SelectItem>
                <SelectItem value="payment_plan">Splátkový kalendář</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="invoiceDetails" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Detaily faktury <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="invoiceDetails"
              placeholder="Číslo faktury, částka, datum splatnosti, projekt..."
              value={formData.invoiceDetails as string || ''}
              onChange={(e) => handleInputChange('invoiceDetails', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="serviceDescription" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Popis služeb <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="serviceDescription"
              placeholder="Detailní popis vykonané práce, dodávek, hodin..."
              value={formData.serviceDescription as string || ''}
              onChange={(e) => handleInputChange('serviceDescription', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="clientInfo" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Informace o klientovi
            </Label>
            <Input
              id="clientInfo"
              placeholder="Název firmy, kontaktní osoba..."
              value={formData.clientInfo as string || ''}
              onChange={(e) => handleInputChange('clientInfo', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="paymentTerms" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Platební podmínky <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.paymentTerms as string || ''} onValueChange={(value) => handleInputChange('paymentTerms', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Splatnost a podmínky" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="immediate">Okamžitě</SelectItem>
                <SelectItem value="7_days">7 dní</SelectItem>
                <SelectItem value="14_days">14 dní</SelectItem>
                <SelectItem value="30_days">30 dní</SelectItem>
                <SelectItem value="60_days">60 dní</SelectItem>
                <SelectItem value="upon_delivery">Po dodání</SelectItem>
                <SelectItem value="installments">Na splátky</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="communicationTone" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Tón komunikace
            </Label>
            <Select value={formData.communicationTone as string || ''} onValueChange={(value) => handleInputChange('communicationTone', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jakým tónem komunikovat" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="professional">Profesionální</SelectItem>
                <SelectItem value="friendly">Přátelský</SelectItem>
                <SelectItem value="firm">Důrazný</SelectItem>
                <SelectItem value="diplomatic">Diplomatický</SelectItem>
                <SelectItem value="urgent">Urgentní</SelectItem>
                <SelectItem value="understanding">Chápavý</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'portfolio-presentation':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="presentationType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ prezentace <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.presentationType as string || ''} onValueChange={(value) => handleInputChange('presentationType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký typ portfolia vytváříte" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="general_portfolio">Obecné portfolio</SelectItem>
                <SelectItem value="web_development">Web development</SelectItem>
                <SelectItem value="graphic_design">Grafický design</SelectItem>
                <SelectItem value="writing_portfolio">Copywriting/Content</SelectItem>
                <SelectItem value="marketing_portfolio">Digitální marketing</SelectItem>
                <SelectItem value="consulting_services">Konzultační služby</SelectItem>
                <SelectItem value="photography">Fotografie</SelectItem>
                <SelectItem value="video_production">Video produkce</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="expertise" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Hlavní expertiza <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="expertise"
              placeholder="React, Node.js, UX/UI design, SEO optimalizace..."
              value={formData.expertise as string || ''}
              onChange={(e) => handleInputChange('expertise', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="experience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Zkušenosti <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="experience"
              placeholder="5+ let zkušeností s e-commerce, 50+ úspěšných projektů..."
              value={formData.experience as string || ''}
              onChange={(e) => handleInputChange('experience', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="keyProjects" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Klíčové projekty <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="keyProjects"
              placeholder="E-shop pro XYZ (React, Node.js), mobilní app pro ABC..."
              value={formData.keyProjects as string || ''}
              onChange={(e) => handleInputChange('keyProjects', e.target.value)}
              rows={4}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="targetClients" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Cílová klientela <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.targetClients as string || ''} onValueChange={(value) => handleInputChange('targetClients', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Pro koho portfolio vytváříte" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="startups">Startupy</SelectItem>
                <SelectItem value="small_business">Malé firmy</SelectItem>
                <SelectItem value="enterprise">Velké korporace</SelectItem>
                <SelectItem value="agencies">Agentury</SelectItem>
                <SelectItem value="ecommerce">E-commerce</SelectItem>
                <SelectItem value="nonprofits">Neziskovky</SelectItem>
                <SelectItem value="healthcare">Zdravotnictví</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
                <SelectItem value="education">Vzdělávání</SelectItem>
                <SelectItem value="universal">Všechny typy klientů</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="uniqueValue" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Jedinečná hodnota <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="uniqueValue"
              placeholder="Co vás odlišuje od konkurence, vaše výhody..."
              value={formData.uniqueValue as string || ''}
              onChange={(e) => handleInputChange('uniqueValue', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
        </div>
      );

    default:
      return null;
  }
}; 