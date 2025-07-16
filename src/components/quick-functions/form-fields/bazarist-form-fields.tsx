import React from 'react';
import { Label } from '../../ui/label';
import { Input } from '../../ui/input';
import { Textarea } from '../../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';

interface FormData {
  [key: string]: string | boolean | File;
}

interface BazaristFormFieldsProps {
  type: string;
  formData: FormData;
  handleInputChange: (field: string, value: string | boolean | File) => void;
}

export const BazaristFormFields: React.FC<BazaristFormFieldsProps> = ({
  type,
  formData,
  handleInputChange
}) => {
  // Společné theme třídy pro konzistentní styling
  const commonThemeClasses = {
    headingPrimary: 'text-gray-900 dark:text-white',
  };

  switch (type) {
    case 'bazos-sbazar-ad':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="item_name" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Název předmětu <span className="text-red-500">*</span>
            </Label>
            <Input
              id="item_name"
              placeholder="Např. iPhone 13 Pro 128GB Space Gray"
              value={formData.item_name as string || ''}
              onChange={(e) => handleInputChange('item_name', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="item_category" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Kategorie</Label>
            <Select value={formData.item_category as string || ''} onValueChange={(value) => handleInputChange('item_category', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte kategorii" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="electronics">Elektronika</SelectItem>
                <SelectItem value="phones">Mobily a telefony</SelectItem>
                <SelectItem value="computers">Počítače</SelectItem>
                <SelectItem value="automotive">Auto a moto</SelectItem>
                <SelectItem value="clothing">Oblečení</SelectItem>
                <SelectItem value="home_garden">Dům a zahrada</SelectItem>
                <SelectItem value="sports">Sport</SelectItem>
                <SelectItem value="other">Ostatní</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="item_condition" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Stav</Label>
            <Select value={formData.item_condition as string || ''} onValueChange={(value) => handleInputChange('item_condition', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte stav" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">Nový</SelectItem>
                <SelectItem value="like_new">Jako nový</SelectItem>
                <SelectItem value="very_good">Velmi dobrý</SelectItem>
                <SelectItem value="good">Dobrý</SelectItem>
                <SelectItem value="fair">Uspokojivý</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="price" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cena</Label>
            <Input
              id="price"
              placeholder="15 000 Kč"
              value={formData.price as string || ''}
              onChange={(e) => handleInputChange('price', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="item_description" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Popis předmětu</Label>
            <Textarea
              id="item_description"
              placeholder="Detailní popis vlastností a stavu..."
              value={formData.item_description as string || ''}
              onChange={(e) => handleInputChange('item_description', e.target.value)}
              rows={4}
              className="mt-2 resize-none"
            />
          </div>
        </div>
      );

    case 'facebook-marketplace':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="item_title" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Název předmětu <span className="text-red-500">*</span>
            </Label>
            <Input
              id="item_title"
              placeholder="Samsung Galaxy S23 Ultra 256GB"
              value={formData.item_title as string || ''}
              onChange={(e) => handleInputChange('item_title', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="price" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cena</Label>
            <Input
              id="price"
              placeholder="18500 Kč"
              value={formData.price as string || ''}
              onChange={(e) => handleInputChange('price', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="item_condition" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Stav</Label>
            <Select value={formData.item_condition as string || ''} onValueChange={(value) => handleInputChange('item_condition', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte stav" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="brand_new">Úplně nový</SelectItem>
                <SelectItem value="like_new">Jako nový</SelectItem>
                <SelectItem value="excellent">Výborný</SelectItem>
                <SelectItem value="good">Dobrý</SelectItem>
                <SelectItem value="fair">Průměrný</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="item_description" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Popis předmětu</Label>
            <Textarea
              id="item_description"
              placeholder="Popište předmět, specifikace, funkce..."
              value={formData.item_description as string || ''}
              onChange={(e) => handleInputChange('item_description', e.target.value)}
              rows={4}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="pickup_location" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Místo vyzvednutí</Label>
            <Input
              id="pickup_location"
              placeholder="Praha 6, Brno centrum..."
              value={formData.pickup_location as string || ''}
              onChange={(e) => handleInputChange('pickup_location', e.target.value)}
              className="mt-2"
            />
          </div>
        </div>
      );

    case 'pricing-negotiation':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="item_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ předmětu <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.item_type as string || ''} onValueChange={(value) => handleInputChange('item_type', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte typ" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="electronics">Elektronika</SelectItem>
                <SelectItem value="automotive">Auto/moto</SelectItem>
                <SelectItem value="furniture">Nábytek</SelectItem>
                <SelectItem value="clothing">Oblečení</SelectItem>
                <SelectItem value="collectibles">Sběratelské předměty</SelectItem>
                <SelectItem value="other">Ostatní</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="initial_price" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Počáteční cena</Label>
            <Input
              id="initial_price"
              placeholder="25 000 Kč"
              value={formData.initial_price as string || ''}
              onChange={(e) => handleInputChange('initial_price', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="target_price" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová cena</Label>
            <Input
              id="target_price"
              placeholder="20 000 Kč"
              value={formData.target_price as string || ''}
              onChange={(e) => handleInputChange('target_price', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="negotiation_strategy" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Strategie vyjednávání</Label>
            <Select value={formData.negotiation_strategy as string || ''} onValueChange={(value) => handleInputChange('negotiation_strategy', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte strategii" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="gradual">Postupné snižování</SelectItem>
                <SelectItem value="bundle">Balíčkové nabídky</SelectItem>
                <SelectItem value="urgency">Časově omezené nabídky</SelectItem>
                <SelectItem value="alternative">Alternativní řešení</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'photo-description-guide':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="item_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ předmětu <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.item_type as string || ''} onValueChange={(value) => handleInputChange('item_type', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte typ" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="electronics">Elektronika (telefony, notebooky)</SelectItem>
                <SelectItem value="clothing">Oblečení a doplňky</SelectItem>
                <SelectItem value="furniture">Nábytek</SelectItem>
                <SelectItem value="jewelry">Šperky a hodinky</SelectItem>
                <SelectItem value="automotive">Auto/moto</SelectItem>
                <SelectItem value="sports">Sportovní vybavení</SelectItem>
                <SelectItem value="other">Ostatní</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="item_condition" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Stav předmětu</Label>
            <Select value={formData.item_condition as string || ''} onValueChange={(value) => handleInputChange('item_condition', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte stav" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">Nový v balení</SelectItem>
                <SelectItem value="like_new">Jako nový</SelectItem>
                <SelectItem value="excellent">Výborný</SelectItem>
                <SelectItem value="good">Dobrý s mírnými známkami používání</SelectItem>
                <SelectItem value="fair">Používaný s viditelnými vadami</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="key_features" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Klíčové vlastnosti k ukázání</Label>
            <Textarea
              id="key_features"
              placeholder="Originální balení, všechny porty, obrazovka..."
              value={formData.key_features as string || ''}
              onChange={(e) => handleInputChange('key_features', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="photo_platform" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Kde budete fotky používat</Label>
            <Select value={formData.photo_platform as string || ''} onValueChange={(value) => handleInputChange('photo_platform', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte platformu" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="bazos">Bazos.cz</SelectItem>
                <SelectItem value="facebook">Facebook Marketplace</SelectItem>
                <SelectItem value="aukro">Aukro.cz</SelectItem>
                <SelectItem value="multiple">Více platforem</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'buyer-inquiry-responses':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="inquiry_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ dotazu <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.inquiry_type as string || ''} onValueChange={(value) => handleInputChange('inquiry_type', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte typ dotazu" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="price_negotiation">Vyjednávání ceny</SelectItem>
                <SelectItem value="condition_question">Dotaz na stav</SelectItem>
                <SelectItem value="technical_specs">Technické specifikace</SelectItem>
                <SelectItem value="pickup_delivery">Vyzvednutí/dodání</SelectItem>
                <SelectItem value="payment_methods">Způsoby platby</SelectItem>
                <SelectItem value="warranty">Záruka</SelectItem>
                <SelectItem value="lowball_offer">Nízká nabídka</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="buyer_message" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Zpráva od kupujícího</Label>
            <Textarea
              id="buyer_message"
              placeholder="Vložte zprávu od potenciálního kupujícího..."
              value={formData.buyer_message as string || ''}
              onChange={(e) => handleInputChange('buyer_message', e.target.value)}
              rows={4}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="response_tone" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Tón odpovědi</Label>
            <Select value={formData.response_tone as string || ''} onValueChange={(value) => handleInputChange('response_tone', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte tón" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="friendly">Přátelský</SelectItem>
                <SelectItem value="professional">Profesionální</SelectItem>
                <SelectItem value="firm">Stanovný</SelectItem>
                <SelectItem value="helpful">Nápomocný</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    default:
      return null;
  }
}; 