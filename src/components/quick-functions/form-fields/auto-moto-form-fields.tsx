import React from 'react';
import { Input } from '../../ui/input';
import { Textarea } from '../../ui/textarea';
import { Label } from '../../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';

interface FormData {
  [key: string]: string | boolean | File;
}

interface AutoMotoFormFieldsProps {
  type: string;
  formData: FormData;
  handleInputChange: (field: string, value: string | boolean | File) => void;
}

export const AutoMotoFormFields: React.FC<AutoMotoFormFieldsProps> = ({
  type,
  formData,
  handleInputChange,
}) => {
  // Společné CSS třídy pro témata
  const commonThemeClasses = {
    headingPrimary: 'text-slate-900 dark:text-slate-100',
  };

  switch (type) {
    case 'vehicle-listing':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="vehicleType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ vozidla <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.vehicleType as string || ''} onValueChange={(value) => handleInputChange('vehicleType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte typ vozidla" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="osobni">Osobní automobil</SelectItem>
                <SelectItem value="motocykl">Motocykl</SelectItem>
                <SelectItem value="uzitkove">Užitkové vozidlo</SelectItem>
                <SelectItem value="nakladni">Nákladní vozidlo</SelectItem>
                <SelectItem value="autobus">Autobus</SelectItem>
                <SelectItem value="karavan">Karavan</SelectItem>
                <SelectItem value="prives">Přívěs</SelectItem>
                <SelectItem value="traktory">Traktor/zemědělské</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="vehicleBasics" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Základní údaje <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="vehicleBasics"
              placeholder="Škoda Octavia 1.6 TDI, 2018, 120 000 km, diesel, manuální"
              value={formData.vehicleBasics as string || ''}
              onChange={(e) => handleInputChange('vehicleBasics', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
            <p className="text-xs text-muted-foreground mt-1">Značka, model, rok, nájezd, palivo, převodovka</p>
          </div>
          <div>
            <Label htmlFor="price" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Cena <span className="text-red-500">*</span>
            </Label>
            <Input
              id="price"
              placeholder="350 000 Kč nebo dohodou"
              value={formData.price as string || ''}
              onChange={(e) => handleInputChange('price', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="condition" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Stav vozidla <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.condition as string || ''} onValueChange={(value) => handleInputChange('condition', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte stav" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nove">Nové</SelectItem>
                <SelectItem value="jako_nove">Jako nové</SelectItem>
                <SelectItem value="velmi_dobre">Velmi dobré</SelectItem>
                <SelectItem value="dobre">Dobré</SelectItem>
                <SelectItem value="uspokojive">Uspokojivé</SelectItem>
                <SelectItem value="k_oprave">K opravě</SelectItem>
                <SelectItem value="na_nahradni_dily">Na náhradní díly</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="equipment" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Výbava
            </Label>
            <Textarea
              id="equipment"
              placeholder="Klimatizace, navigace, kožené sedačky, vyhřívané sedačky..."
              value={formData.equipment as string || ''}
              onChange={(e) => handleInputChange('equipment', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="maintenance" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Historie údržby
            </Label>
            <Textarea
              id="maintenance"
              placeholder="Pravidelný servis, nové pneumatiky, nedávno vyměněné brzdy..."
              value={formData.maintenance as string || ''}
              onChange={(e) => handleInputChange('maintenance', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="targetBuyer" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Cílový kupec <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.targetBuyer as string || ''} onValueChange={(value) => handleInputChange('targetBuyer', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Pro koho je vozidlo určeno" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="soukromy">Soukromá osoba</SelectItem>
                <SelectItem value="rodina">Rodiny s dětmi</SelectItem>
                <SelectItem value="mladi_ridici">Mladí řidiči</SelectItem>
                <SelectItem value="podnikatele">Podnikatelé</SelectItem>
                <SelectItem value="firmy">Firmy</SelectItem>
                <SelectItem value="sberatele">Sběratelé</SelectItem>
                <SelectItem value="autodilny">Autodílny</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'technical-description':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="descriptionType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ popisu <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.descriptionType as string || ''} onValueChange={(value) => handleInputChange('descriptionType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký typ technického popisu" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="kompletni">Kompletní technický popis</SelectItem>
                <SelectItem value="motor">Popis motoru a pohonu</SelectItem>
                <SelectItem value="podvozek">Podvozek a brzdy</SelectItem>
                <SelectItem value="karoserie">Karoserie a design</SelectItem>
                <SelectItem value="vybava">Výbava a technologie</SelectItem>
                <SelectItem value="performance">Výkon a spotřeba</SelectItem>
                <SelectItem value="bezpecnost">Bezpečnostní prvky</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="vehicleData" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Základní údaje <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="vehicleData"
              placeholder="BMW X3 xDrive20d, 2022, SUV, 190 koní, automatická převodovka..."
              value={formData.vehicleData as string || ''}
              onChange={(e) => handleInputChange('vehicleData', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="engineSpecs" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Technické parametry motoru
            </Label>
            <Textarea
              id="engineSpecs"
              placeholder="2.0 TDI, 4válcový, turbodiesel, 140 kW/190 k, točivý moment 400 Nm..."
              value={formData.engineSpecs as string || ''}
              onChange={(e) => handleInputChange('engineSpecs', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="equipmentSpecs" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Výbava a technologie
            </Label>
            <Textarea
              id="equipmentSpecs"
              placeholder="LED světla, navigace, adaptivní tempomat, bezklíčové odemykání..."
              value={formData.equipmentSpecs as string || ''}
              onChange={(e) => handleInputChange('equipmentSpecs', e.target.value)}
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
                <SelectValue placeholder="Pro koho je popis určen" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="laici">Laická veřejnost</SelectItem>
                <SelectItem value="znalci">Automobiloví nadšenci</SelectItem>
                <SelectItem value="technici">Technici a mechanici</SelectItem>
                <SelectItem value="obchodnici">Obchodníci</SelectItem>
                <SelectItem value="pojistovny">Pojišťovny</SelectItem>
                <SelectItem value="univerzalni">Univerzální popis</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'pricing-estimation':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="estimationType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ odhadu <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.estimationType as string || ''} onValueChange={(value) => handleInputChange('estimationType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký typ odhadu potřebujete" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="prodejni">Prodejní cena</SelectItem>
                <SelectItem value="nakupni">Nákupní cena</SelectItem>
                <SelectItem value="pojistne">Pojistné ocenění</SelectItem>
                <SelectItem value="trzni">Tržní hodnota</SelectItem>
                <SelectItem value="vymena">Výměna/trade-in</SelectItem>
                <SelectItem value="rychly_prodej">Rychlý prodej</SelectItem>
                <SelectItem value="aukce">Aukční cena</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="vehicleInfo" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Informace o vozidle <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="vehicleInfo"
              placeholder="Škoda Superb 2.0 TDI, 2019, 80 000 km, Ambition, automatická..."
              value={formData.vehicleInfo as string || ''}
              onChange={(e) => handleInputChange('vehicleInfo', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="condition" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Stav vozidla <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.condition as string || ''} onValueChange={(value) => handleInputChange('condition', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Aktuální stav" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="excelentni">Excelentní (jako nové)</SelectItem>
                <SelectItem value="velmi_dobry">Velmi dobrý</SelectItem>
                <SelectItem value="dobry">Dobrý (průměrný)</SelectItem>
                <SelectItem value="uspokojujici">Uspokojující</SelectItem>
                <SelectItem value="spatny">Špatný (nutné opravy)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="equipmentValue" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Hodnotná výbava
            </Label>
            <Textarea
              id="equipmentValue"
              placeholder="Xenony, navigace, kožené sedačky, panorama, tažné zařízení..."
              value={formData.equipmentValue as string || ''}
              onChange={(e) => handleInputChange('equipmentValue', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="negativeFactors" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Negativní faktory
            </Label>
            <Textarea
              id="negativeFactors"
              placeholder="Nehoda v minulosti, vysoký nájezd, nedostatky v laku..."
              value={formData.negativeFactors as string || ''}
              onChange={(e) => handleInputChange('negativeFactors', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="urgency" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Časová naléhavost <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.urgency as string || ''} onValueChange={(value) => handleInputChange('urgency', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jak rychle potřebujete prodat" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="bez_spěchu">Bez spěchu (maximální cena)</SelectItem>
                <SelectItem value="standardni">Standardní doba (2-3 měsíce)</SelectItem>
                <SelectItem value="rychle">Rychle (do měsíce)</SelectItem>
                <SelectItem value="okamžitě">Okamžitě (do týdne)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'buyer-inquiry-response':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="inquiryType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ dotazu <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.inquiryType as string || ''} onValueChange={(value) => handleInputChange('inquiryType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký typ dotazu řešíte" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="zakladni_info">Základní informace</SelectItem>
                <SelectItem value="technicke_udaje">Technické údaje</SelectItem>
                <SelectItem value="prohlidka">Domluva prohlídky</SelectItem>
                <SelectItem value="cena_vyjednavani">Cena a vyjednávání</SelectItem>
                <SelectItem value="financovani">Financování</SelectItem>
                <SelectItem value="vymena">Výměna vozidel</SelectItem>
                <SelectItem value="servisni_historie">Servisní historie</SelectItem>
                <SelectItem value="dokumenty">Dokumenty a papíry</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="vehicleInfo" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Informace o vozidle <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="vehicleInfo"
              placeholder="Ford Focus 1.6 EcoBoost, 2020, 45 000 km, benzín, manuál"
              value={formData.vehicleInfo as string || ''}
              onChange={(e) => handleInputChange('vehicleInfo', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="specificQuestion" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Konkrétní dotaz
            </Label>
            <Textarea
              id="specificQuestion"
              placeholder="Zájemce se ptal na spotřebu, servisní historii, možnost prohlídky..."
              value={formData.specificQuestion as string || ''}
              onChange={(e) => handleInputChange('specificQuestion', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="buyerType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ kupce <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.buyerType as string || ''} onValueChange={(value) => handleInputChange('buyerType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="S kým komunikujete" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="prvni_auto">První auto (začátečník)</SelectItem>
                <SelectItem value="zkuseny_kupec">Zkušený kupec</SelectItem>
                <SelectItem value="nadsenec">Automobilový nadšenec</SelectItem>
                <SelectItem value="prakticky">Praktický kupec</SelectItem>
                <SelectItem value="investor">Investor/obchodník</SelectItem>
                <SelectItem value="firma">Firemní klient</SelectItem>
                <SelectItem value="senior">Senior</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="responseInformation" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Klíčové informace pro odpověď
            </Label>
            <Textarea
              id="responseInformation"
              placeholder="Servis v ASO, nové pneumatiky, garáž, jeden majitel..."
              value={formData.responseInformation as string || ''}
              onChange={(e) => handleInputChange('responseInformation', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="responseStyle" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Styl komunikace
            </Label>
            <Select value={formData.responseStyle as string || ''} onValueChange={(value) => handleInputChange('responseStyle', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jakým způsobem odpovídat" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="profesionalni">Profesionální</SelectItem>
                <SelectItem value="pratelsky">Přátelský</SelectItem>
                <SelectItem value="technicky">Technicky orientovaný</SelectItem>
                <SelectItem value="strucny">Stručný a věcný</SelectItem>
                <SelectItem value="detailni">Detailní vysvětlení</SelectItem>
                <SelectItem value="obchodni">Obchodní</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'service-communication':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="communicationType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ komunikace <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.communicationType as string || ''} onValueChange={(value) => handleInputChange('communicationType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký typ servisní komunikace" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="objednavka">Objednávka servisu</SelectItem>
                <SelectItem value="diagnostika">Diagnostika problému</SelectItem>
                <SelectItem value="cenova_nabidka">Cenová nabídka</SelectItem>
                <SelectItem value="potvrzeni_opravy">Potvrzení opravy</SelectItem>
                <SelectItem value="dokonceni">Dokončení servisu</SelectItem>
                <SelectItem value="reklamace">Reklamace/stížnost</SelectItem>
                <SelectItem value="pravidelny_servis">Pravidelný servis</SelectItem>
                <SelectItem value="nuceny_servis">Nutný/nouzový servis</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="vehicleInfo" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Informace o vozidle <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="vehicleInfo"
              placeholder="Volkswagen Golf VII 1.4 TSI, 2016, 95 000 km, SPZ: 1A2 3456"
              value={formData.vehicleInfo as string || ''}
              onChange={(e) => handleInputChange('vehicleInfo', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="customerInfo" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Informace o zákazníkovi
            </Label>
            <Input
              id="customerInfo"
              placeholder="Pan Novák, +420 123 456 789, staly_zakaznik@email.cz"
              value={formData.customerInfo as string || ''}
              onChange={(e) => handleInputChange('customerInfo', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="serviceDetails" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Detaily servisu <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="serviceDetails"
              placeholder="Výměna oleje a filtrů, kontrola brzd, diagnostika motoru..."
              value={formData.serviceDetails as string || ''}
              onChange={(e) => handleInputChange('serviceDetails', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="issueDescription" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Popis problému
            </Label>
            <Textarea
              id="issueDescription"
              placeholder="Vozidlo při startování dělá divné zvuky, nepravidelné otáčky..."
              value={formData.issueDescription as string || ''}
              onChange={(e) => handleInputChange('issueDescription', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="timeframe" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Časový rámec
            </Label>
            <Select value={formData.timeframe as string || ''} onValueChange={(value) => handleInputChange('timeframe', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Kdy má být servis dokončen" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="dnes">Dnes (urgentní)</SelectItem>
                <SelectItem value="zitra">Zítra</SelectItem>
                <SelectItem value="tyden">Do týdne</SelectItem>
                <SelectItem value="flexibilni">Flexibilní termín</SelectItem>
                <SelectItem value="dohodou">Dle dohody</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="communicationStyle" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Styl komunikace
            </Label>
            <Select value={formData.communicationStyle as string || ''} onValueChange={(value) => handleInputChange('communicationStyle', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jakým způsobem komunikovat" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="profesionalni">Profesionální</SelectItem>
                <SelectItem value="pratelsky">Přátelský</SelectItem>
                <SelectItem value="technicky">Technický</SelectItem>
                <SelectItem value="jednoduchy">Jednoduše srozumitelný</SelectItem>
                <SelectItem value="detailni">Detailní vysvětlení</SelectItem>
                <SelectItem value="strucny">Stručný a věcný</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    default:
      return null;
  }
}; 