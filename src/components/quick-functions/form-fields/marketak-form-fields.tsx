import React from 'react';
import { Input } from '../../ui/input';
import { Textarea } from '../../ui/textarea';
import { Label } from '../../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';

interface FormData {
  [key: string]: string | boolean | File;
}

interface MarketakFormFieldsProps {
  type: string;
  formData: FormData;
  handleInputChange: (field: string, value: string | boolean | File) => void;
}

export const MarketakFormFields: React.FC<MarketakFormFieldsProps> = ({
  type,
  formData,
  handleInputChange,
}) => {
  // Společné CSS třídy pro témata
  const commonThemeClasses = {
    headingPrimary: 'text-slate-900 dark:text-slate-100',
  };

  switch (type) {
    case 'facebook-instagram-ads':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="campaign_objective" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Cíl kampaně <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.campaign_objective as string || ''} onValueChange={(value) => handleInputChange('campaign_objective', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte cíl" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="brand_awareness">Povědomí o značce</SelectItem>
                <SelectItem value="reach">Dosah</SelectItem>
                <SelectItem value="traffic">Návštěvnost webu</SelectItem>
                <SelectItem value="engagement">Zapojení</SelectItem>
                <SelectItem value="lead_generation">Generování kontaktů</SelectItem>
                <SelectItem value="conversions">Konverze</SelectItem>
                <SelectItem value="sales">Prodeje</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
            <Textarea
              id="target_audience"
              placeholder="Ženy 25-45 let, zájemkyně o fitness, Praha a okolí..."
              value={formData.target_audience as string || ''}
              onChange={(e) => handleInputChange('target_audience', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="product_service" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Produkt/služba</Label>
            <Textarea
              id="product_service"
              placeholder="Online kurz španělštiny pro začátečníky..."
              value={formData.product_service as string || ''}
              onChange={(e) => handleInputChange('product_service', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="unique_value_prop" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Hlavní výhoda (USP)</Label>
            <Textarea
              id="unique_value_prop"
              placeholder="Naučte se španělsky za 30 dní díky AI personalizaci..."
              value={formData.unique_value_prop as string || ''}
              onChange={(e) => handleInputChange('unique_value_prop', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="ad_format" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Formát reklamy</Label>
            <Select value={formData.ad_format as string || ''} onValueChange={(value) => handleInputChange('ad_format', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte formát" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="single_image">Jeden obrázek</SelectItem>
                <SelectItem value="carousel">Karusel (více obrázků)</SelectItem>
                <SelectItem value="video">Video</SelectItem>
                <SelectItem value="stories">Stories</SelectItem>
                <SelectItem value="reels">Reels</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'google-ads-copy':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="keyword" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Hlavní klíčové slovo <span className="text-red-500">*</span>
            </Label>
            <Input
              id="keyword"
              placeholder="online kurz angličtiny"
              value={formData.keyword as string || ''}
              onChange={(e) => handleInputChange('keyword', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="product_service" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Produkt/služba</Label>
            <Textarea
              id="product_service"
              placeholder="Online kurz angličtiny pro dospělé..."
              value={formData.product_service as string || ''}
              onChange={(e) => handleInputChange('product_service', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
            <Input
              id="target_audience"
              placeholder="Dospělí 25-45 let, Praha"
              value={formData.target_audience as string || ''}
              onChange={(e) => handleInputChange('target_audience', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="unique_selling_point" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Hlavní výhoda (USP)</Label>
            <Textarea
              id="unique_selling_point"
              placeholder="Naučte se anglicky za 3 měsíce..."
              value={formData.unique_selling_point as string || ''}
              onChange={(e) => handleInputChange('unique_selling_point', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="special_offer" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Speciální nabídka</Label>
            <Input
              id="special_offer"
              placeholder="50% sleva, první lekce zdarma"
              value={formData.special_offer as string || ''}
              onChange={(e) => handleInputChange('special_offer', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="ad_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Typ reklamy</Label>
            <Select value={formData.ad_type as string || ''} onValueChange={(value) => handleInputChange('ad_type', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte typ" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="search">Vyhledávací reklama</SelectItem>
                <SelectItem value="display">Display reklama</SelectItem>
                <SelectItem value="shopping">Shopping reklama</SelectItem>
                <SelectItem value="responsive">Responzivní reklama</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'email-marketing-campaign':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="campaign_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ kampaně <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.campaign_type as string || ''} onValueChange={(value) => handleInputChange('campaign_type', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte typ" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="promotional">Promo kampaň</SelectItem>
                <SelectItem value="newsletter">Newsletter</SelectItem>
                <SelectItem value="welcome">Uvítací série</SelectItem>
                <SelectItem value="abandoned_cart">Opuštěný košík</SelectItem>
                <SelectItem value="product_launch">Spuštění produktu</SelectItem>
                <SelectItem value="educational">Vzdělávací obsah</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
            <Textarea
              id="target_audience"
              placeholder="Stávající zákazníci, noví subscriber, segmentace..."
              value={formData.target_audience as string || ''}
              onChange={(e) => handleInputChange('target_audience', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="main_message" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Hlavní sdělení</Label>
            <Textarea
              id="main_message"
              placeholder="Klíčové sdělení kampaně..."
              value={formData.main_message as string || ''}
              onChange={(e) => handleInputChange('main_message', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="call_to_action" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Call-to-Action</Label>
            <Input
              id="call_to_action"
              placeholder="Koupit nyní, Registrovat se, Stáhnout..."
              value={formData.call_to_action as string || ''}
              onChange={(e) => handleInputChange('call_to_action', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="special_offer" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Speciální nabídka</Label>
            <Input
              id="special_offer"
              placeholder="Sleva, bonus, časově omezená akce..."
              value={formData.special_offer as string || ''}
              onChange={(e) => handleInputChange('special_offer', e.target.value)}
              className="mt-2"
            />
          </div>
        </div>
      );

    case 'influencer-outreach':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="influencer_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ influencera <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.influencer_type as string || ''} onValueChange={(value) => handleInputChange('influencer_type', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte typ" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nano">Nano (1K-10K)</SelectItem>
                <SelectItem value="micro">Micro (10K-100K)</SelectItem>
                <SelectItem value="macro">Macro (100K-1M)</SelectItem>
                <SelectItem value="mega">Mega (1M+)</SelectItem>
                <SelectItem value="celebrity">Celebrity</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="niche_industry" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Niche/Odvětví</Label>
            <Input
              id="niche_industry"
              placeholder="Fashion, fitness, tech, lifestyle..."
              value={formData.niche_industry as string || ''}
              onChange={(e) => handleInputChange('niche_industry', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="collaboration_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Typ spolupráce</Label>
            <Select value={formData.collaboration_type as string || ''} onValueChange={(value) => handleInputChange('collaboration_type', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte typ" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sponsored_post">Sponzorovaný příspěvek</SelectItem>
                <SelectItem value="product_review">Recenze produktu</SelectItem>
                <SelectItem value="brand_ambassador">Brand ambasador</SelectItem>
                <SelectItem value="giveaway">Soutěž/Giveaway</SelectItem>
                <SelectItem value="event_promotion">Promoce události</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="brand_product" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Značka/Produkt</Label>
            <Textarea
              id="brand_product"
              placeholder="Popis vaší značky a produktu..."
              value={formData.brand_product as string || ''}
              onChange={(e) => handleInputChange('brand_product', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="value_proposition" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Hodnota pro influencera</Label>
            <Textarea
              id="value_proposition"
              placeholder="Co nabízíte - odměna, produkty, dlouhodobá spolupráce..."
              value={formData.value_proposition as string || ''}
              onChange={(e) => handleInputChange('value_proposition', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
        </div>
      );

    case 'brand-messaging':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="brand_name" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Název značky <span className="text-red-500">*</span>
            </Label>
            <Input
              id="brand_name"
              placeholder="Název vaší značky"
              value={formData.brand_name as string || ''}
              onChange={(e) => handleInputChange('brand_name', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="industry_sector" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Odvětví/Sektor</Label>
            <Input
              id="industry_sector"
              placeholder="E-commerce, SaaS, zdraví, finance..."
              value={formData.industry_sector as string || ''}
              onChange={(e) => handleInputChange('industry_sector', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
            <Textarea
              id="target_audience"
              placeholder="Detailní popis cílové skupiny - demografie, potřeby, bolesti..."
              value={formData.target_audience as string || ''}
              onChange={(e) => handleInputChange('target_audience', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="brand_values" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Hodnoty značky</Label>
            <Textarea
              id="brand_values"
              placeholder="Klíčové hodnoty, mise, vize značky..."
              value={formData.brand_values as string || ''}
              onChange={(e) => handleInputChange('brand_values', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="brand_personality" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Osobnost značky</Label>
            <Select value={formData.brand_personality as string || ''} onValueChange={(value) => handleInputChange('brand_personality', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte osobnost" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="professional">Profesionální</SelectItem>
                <SelectItem value="friendly">Přátelská</SelectItem>
                <SelectItem value="innovative">Inovativní</SelectItem>
                <SelectItem value="trustworthy">Důvěryhodná</SelectItem>
                <SelectItem value="bold">Odvážná</SelectItem>
                <SelectItem value="caring">Pečující</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="unique_value_prop" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Jedinečná hodnota</Label>
            <Textarea
              id="unique_value_prop"
              placeholder="Co vás odlišuje od konkurence..."
              value={formData.unique_value_prop as string || ''}
              onChange={(e) => handleInputChange('unique_value_prop', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
        </div>
      );

    default:
      return null;
  }
}; 