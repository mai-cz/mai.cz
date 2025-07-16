import React from 'react';
import { Input } from '../../ui/input';
import { Textarea } from '../../ui/textarea';
import { Label } from '../../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';

interface FormData {
  [key: string]: string | boolean | File;
}

interface RealitakFormFieldsProps {
  type: string;
  formData: FormData;
  handleInputChange: (field: string, value: string | boolean | File) => void;
}

export const RealitakFormFields: React.FC<RealitakFormFieldsProps> = ({
  type,
  formData,
  handleInputChange,
}) => {
  // Společné CSS třídy pro témata
  const commonThemeClasses = {
    headingPrimary: 'text-slate-900 dark:text-slate-100',
  };

  switch (type) {
    case 'property-listing':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="propertyType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ nemovitosti <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.propertyType as string || ''} onValueChange={(value) => handleInputChange('propertyType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte typ nemovitosti" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="byt">Byt</SelectItem>
                <SelectItem value="rodinny_dum">Rodinný dům</SelectItem>
                <SelectItem value="chata_chalupa">Chata/chalupa</SelectItem>
                <SelectItem value="pozemek">Pozemek</SelectItem>
                <SelectItem value="komercni">Komerční prostor</SelectItem>
                <SelectItem value="garaz">Garáž</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="transactionType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ transakce <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.transactionType as string || ''} onValueChange={(value) => handleInputChange('transactionType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Prodej nebo pronájem" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="prodej">Prodej</SelectItem>
                <SelectItem value="pronajem">Pronájem</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="location" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Lokalita <span className="text-red-500">*</span>
            </Label>
            <Input
              id="location"
              placeholder="Praha 2, Vinohrady - konkrétní adresa nebo oblast"
              value={formData.location as string || ''}
              onChange={(e) => handleInputChange('location', e.target.value)}
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-1">Uveďte město, městskou část a nejbližší orientační body</p>
          </div>
          <div>
            <Label htmlFor="price" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Cena <span className="text-red-500">*</span>
            </Label>
            <Input
              id="price"
              placeholder="4 500 000 Kč nebo 25 000 Kč/měsíc"
              value={formData.price as string || ''}
              onChange={(e) => handleInputChange('price', e.target.value)}
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-1">Uveďte celkovou cenu nebo měsíční nájem</p>
          </div>
          <div>
            <Label htmlFor="size" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Velikost <span className="text-red-500">*</span>
            </Label>
            <Input
              id="size"
              placeholder="3+1, 85 m², zahrada 300 m²"
              value={formData.size as string || ''}
              onChange={(e) => handleInputChange('size', e.target.value)}
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-1">Dispozice, užitná plocha, případně velikost pozemku</p>
          </div>
          <div>
            <Label htmlFor="propertyDetails" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Detaily nemovitosti <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="propertyDetails"
              placeholder="Stav nemovitosti, rok výstavby, vybavení, parkování, energetická třída..."
              value={formData.propertyDetails as string || ''}
              onChange={(e) => handleInputChange('propertyDetails', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
            <p className="text-xs text-muted-foreground mt-1">Technické parametry, stav, vybavení a další důležité informace</p>
          </div>
          <div>
            <Label htmlFor="highlights" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Hlavní výhody <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="highlights"
              placeholder="Výborná dostupnost MHD, klidná lokalita, moderní rekonstrukce..."
              value={formData.highlights as string || ''}
              onChange={(e) => handleInputChange('highlights', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
            <p className="text-xs text-muted-foreground mt-1">Co dělá tuto nemovitost výjimečnou a atraktivní</p>
          </div>
          <div>
            <Label htmlFor="targetAudience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Cílová skupina <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.targetAudience as string || ''} onValueChange={(value) => handleInputChange('targetAudience', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Komu je nemovitost určena" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mladepary">Mladé páry/rodiny s dětmi</SelectItem>
                <SelectItem value="seniori">Senioři</SelectItem>
                <SelectItem value="investori">Investoři</SelectItem>
                <SelectItem value="studenti">Studenti/mladí profesionálové</SelectItem>
                <SelectItem value="podnikatele">Podnikatelé</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'email-follow-up':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="followUpType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ follow-up <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.followUpType as string || ''} onValueChange={(value) => handleInputChange('followUpType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Důvod follow-up emailu" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="po_prohlidce">Po prohlídce nemovitosti</SelectItem>
                <SelectItem value="zmena_nabidky">Po změně nabídky</SelectItem>
                <SelectItem value="pravidelny_kontakt">Pravidelný kontakt s klientem</SelectItem>
                <SelectItem value="reakce_dotaz">Reakce na dotaz klienta</SelectItem>
                <SelectItem value="nove_nemovitosti">Pozvánka na nové nemovitosti</SelectItem>
                <SelectItem value="priprava_smlouva">Příprava na podpis smlouvy</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="clientStage" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Fáze klienta <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.clientStage as string || ''} onValueChange={(value) => handleInputChange('clientStage', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="V jaké fázi se klient nachází" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="prvni_kontakt">První kontakt/dotaz</SelectItem>
                <SelectItem value="po_prohlidce">Po prohlídce</SelectItem>
                <SelectItem value="zvazuje_nabidku">Zvažuje nabídku</SelectItem>
                <SelectItem value="pripraven_koupit">Připraven koupit/pronajmout</SelectItem>
                <SelectItem value="dlouhodoby_klient">Dlouhodobý klient</SelectItem>
                <SelectItem value="referral">Doporučený klient</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="propertyInfo" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Informace o nemovitosti <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="propertyInfo"
              placeholder="3+1 byt Praha 2, 85m², 4.5M Kč - nebo obecný popis typu nemovitosti..."
              value={formData.propertyInfo as string || ''}
              onChange={(e) => handleInputChange('propertyInfo', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="clientName" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Jméno klienta
            </Label>
            <Input
              id="clientName"
              placeholder="Pan Novák, paní Svobodová..."
              value={formData.clientName as string || ''}
              onChange={(e) => handleInputChange('clientName', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="previousInteraction" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Předchozí interakce
            </Label>
            <Textarea
              id="previousInteraction"
              placeholder="Prohlídka proběhla v úterý, klient projevil zájem, diskutovali jsme financování..."
              value={formData.previousInteraction as string || ''}
              onChange={(e) => handleInputChange('previousInteraction', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="nextSteps" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Další kroky
            </Label>
            <Textarea
              id="nextSteps"
              placeholder="Domluvit si druhou prohlídku, připravit finanční kalkulaci, doručit dodatečné dokumenty..."
              value={formData.nextSteps as string || ''}
              onChange={(e) => handleInputChange('nextSteps', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
        </div>
      );

    case 'market-analysis':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="analysisType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ analýzy <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.analysisType as string || ''} onValueChange={(value) => handleInputChange('analysisType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký typ analýzy potřebujete" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="oceneni">Tržní ocenění konkrétní nemovitosti</SelectItem>
                <SelectItem value="lokalita">Analýza lokality/čtvrti</SelectItem>
                <SelectItem value="trend">Analýza trendů na trhu</SelectItem>
                <SelectItem value="investice">Investiční příležitosti</SelectItem>
                <SelectItem value="segment">Celý realitní segment</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="propertyType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ nemovitosti <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.propertyType as string || ''} onValueChange={(value) => handleInputChange('propertyType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte typ nemovitosti" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="byt">Byty</SelectItem>
                <SelectItem value="rodinny_dum">Rodinné domy</SelectItem>
                <SelectItem value="chata_chalupa">Chaty a chalupy</SelectItem>
                <SelectItem value="pozemek">Pozemky</SelectItem>
                <SelectItem value="komercni">Komerční nemovitosti</SelectItem>
                <SelectItem value="vsechny">Všechny typy</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="location" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Lokalita <span className="text-red-500">*</span>
            </Label>
            <Input
              id="location"
              placeholder="Praha, Brno, konkrétní čtvrť nebo region..."
              value={formData.location as string || ''}
              onChange={(e) => handleInputChange('location', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="timeFrame" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Časové období <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.timeFrame as string || ''} onValueChange={(value) => handleInputChange('timeFrame', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Za jaké období analyzovat" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="aktualni">Aktuální stav trhu</SelectItem>
                <SelectItem value="3mesice">Posledních 3 měsíce</SelectItem>
                <SelectItem value="6mesicu">Posledních 6 měsíců</SelectItem>
                <SelectItem value="rok">Posledních 12 měsíců</SelectItem>
                <SelectItem value="2roky">Posledních 24 měsíců</SelectItem>
                <SelectItem value="dlouhodoby">Dlouhodobý trend (5+ let)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="purposeOfAnalysis" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Účel analýzy <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.purposeOfAnalysis as string || ''} onValueChange={(value) => handleInputChange('purposeOfAnalysis', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="K čemu analýzu potřebujete" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="prodej">Prodej nemovitosti</SelectItem>
                <SelectItem value="koupě">Koupě nemovitosti</SelectItem>
                <SelectItem value="investice">Investiční rozhodnutí</SelectItem>
                <SelectItem value="refinancovani">Refinancování/hypotéka</SelectItem>
                <SelectItem value="poradenstvi">Poradenství pro klienta</SelectItem>
                <SelectItem value="business">Business plánování</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="propertyDetails" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Detaily nemovitosti (je-li relevantní)
            </Label>
            <Textarea
              id="propertyDetails"
              placeholder="3+1, 85m², panel 1985, po rekonstrukci, OV, metro 5 min..."
              value={formData.propertyDetails as string || ''}
              onChange={(e) => handleInputChange('propertyDetails', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
        </div>
      );

    case 'client-communication':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="communicationType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ komunikace <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.communicationType as string || ''} onValueChange={(value) => handleInputChange('communicationType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký typ zprávy potřebujete" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="uvitaci_email">Uvítací email pro nového klienta</SelectItem>
                <SelectItem value="odpoved_dotaz">Odpověď na dotaz</SelectItem>
                <SelectItem value="pozvankas_prohlidka">Pozvánka na prohlídku</SelectItem>
                <SelectItem value="smlouva_priprava">Příprava k podpisu smlouvy</SelectItem>
                <SelectItem value="vyjadreni_nabidka">Vyjádření k nabídce</SelectItem>
                <SelectItem value="informace_proces">Informace o procesu</SelectItem>
                <SelectItem value="reklamace_stiznost">Řešení reklamace/stížnosti</SelectItem>
                <SelectItem value="ukonceni_spoluprace">Ukončení spolupráce</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="clientType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ klienta <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.clientType as string || ''} onValueChange={(value) => handleInputChange('clientType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="S kým komunikujete" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="kupec_prvni">První kupci</SelectItem>
                <SelectItem value="kupec_zkuseny">Zkušení kupci</SelectItem>
                <SelectItem value="investor">Investoři</SelectItem>
                <SelectItem value="prodejce">Prodávající</SelectItem>
                <SelectItem value="najemce">Nájemci</SelectItem>
                <SelectItem value="pronajimatel">Pronajímatelé</SelectItem>
                <SelectItem value="developer">Developeři</SelectItem>
                <SelectItem value="firemni_klient">Firemní klient</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="propertyDetails" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Informace o nemovitosti <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="propertyDetails"
              placeholder="3+1 byt Praha 2, 85m², 4.5M Kč, nebo obecný popis nemovitosti..."
              value={formData.propertyDetails as string || ''}
              onChange={(e) => handleInputChange('propertyDetails', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="clientName" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Jméno klienta
            </Label>
            <Input
              id="clientName"
              placeholder="Pan Novák, paní Svobodová..."
              value={formData.clientName as string || ''}
              onChange={(e) => handleInputChange('clientName', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="specificMessage" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Specifické sdělení
            </Label>
            <Textarea
              id="specificMessage"
              placeholder="Co konkrétně chcete klientovi sdělit, na co odpovídáte..."
              value={formData.specificMessage as string || ''}
              onChange={(e) => handleInputChange('specificMessage', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="communicationChannel" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Komunikační kanál
            </Label>
            <Select value={formData.communicationChannel as string || ''} onValueChange={(value) => handleInputChange('communicationChannel', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jak komunikujete" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="email">E-mail</SelectItem>
                <SelectItem value="telefon">Telefonický hovor</SelectItem>
                <SelectItem value="sms">SMS zpráva</SelectItem>
                <SelectItem value="messenger">WhatsApp/Messenger</SelectItem>
                <SelectItem value="osobne">Osobní schůzka</SelectItem>
                <SelectItem value="dopis">Formální dopis</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'property-presentation':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="propertyType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ nemovitosti <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.propertyType as string || ''} onValueChange={(value) => handleInputChange('propertyType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte typ nemovitosti" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="byt">Byt</SelectItem>
                <SelectItem value="rodinny_dum">Rodinný dům</SelectItem>
                <SelectItem value="vila">Vila/luxusní nemovitost</SelectItem>
                <SelectItem value="chata_chalupa">Chata/chalupa</SelectItem>
                <SelectItem value="pozemek">Pozemek</SelectItem>
                <SelectItem value="komercni">Komerční prostor</SelectItem>
                <SelectItem value="bytovy_dum">Bytový dům</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="presentationType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ prezentace <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.presentationType as string || ''} onValueChange={(value) => handleInputChange('presentationType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký typ prezentace vytváříte" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="prodejni_material">Prodejní materiál</SelectItem>
                <SelectItem value="prezentace_klientum">Prezentace pro klienty</SelectItem>
                <SelectItem value="investorska_prezentace">Investorská prezentace</SelectItem>
                <SelectItem value="marketingovy_material">Marketingový materiál</SelectItem>
                <SelectItem value="online_prezentace">Online prezentace/web</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="propertyAddress" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Adresa nemovitosti <span className="text-red-500">*</span>
            </Label>
            <Input
              id="propertyAddress"
              placeholder="Praha 2, Vinohrady, Korunní 123..."
              value={formData.propertyAddress as string || ''}
              onChange={(e) => handleInputChange('propertyAddress', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="keyFeatures" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Klíčové vlastnosti <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="keyFeatures"
              placeholder="3+1, 85 m², balkon, 2. patro, výtah, OV, rekonstrukce 2020..."
              value={formData.keyFeatures as string || ''}
              onChange={(e) => handleInputChange('keyFeatures', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="uniqueSellingPoints" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Jedinečné prodejní argumenty <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="uniqueSellingPoints"
              placeholder="Panoramatický výhled, historická budova, smart home systém, vlastní zahrada..."
              value={formData.uniqueSellingPoints as string || ''}
              onChange={(e) => handleInputChange('uniqueSellingPoints', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="locationBenefits" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Výhody lokality
            </Label>
            <Textarea
              id="locationBenefits"
              placeholder="Metro 2 min, centrum města, parky v okolí, školy, obchody..."
              value={formData.locationBenefits as string || ''}
              onChange={(e) => handleInputChange('locationBenefits', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="targetAudience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Cílová skupina <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.targetAudience as string || ''} onValueChange={(value) => handleInputChange('targetAudience', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Pro koho je prezentace určena" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="prvni_kupci">První kupci</SelectItem>
                <SelectItem value="investori">Investoři</SelectItem>
                <SelectItem value="rodiny_s_detmi">Rodiny s dětmi</SelectItem>
                <SelectItem value="seniori">Senioři</SelectItem>
                <SelectItem value="mladí_profesionalove">Mladí profesionálové</SelectItem>
                <SelectItem value="firemni_klienti">Firemní klienti</SelectItem>
                <SelectItem value="zahraniční_klienti">Zahraniční klienti</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    default:
      return null;
  }
}; 