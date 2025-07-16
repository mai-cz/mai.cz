import React from 'react';
import { Input } from '../../ui/input';
import { Textarea } from '../../ui/textarea';
import { Label } from '../../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { commonThemeClasses } from '@/lib/theme-colors';

interface FormData {
  [key: string]: string | boolean | File;
}

interface EshoparFormFieldsProps {
  type: string;
  formData: FormData;
  handleInputChange: (field: string, value: string | boolean | File) => void;
}

export const EshoparFormFields: React.FC<EshoparFormFieldsProps> = ({
  type,
  formData,
  handleInputChange
}) => {
  switch (type) {
    case 'audit-eshop':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="shop_url" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              URL e-shopu <span className="text-red-500">*</span>
            </Label>
            <Input
              id="shop_url"
              type="url"
              placeholder="https://www.vas-eshop.cz"
              value={formData.shop_url as string || ''}
              onChange={(e) => handleInputChange('shop_url', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="shop_category" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Kategorie e-shopu <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.shop_category as string || ''} onValueChange={(value) => handleInputChange('shop_category', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte kategorii" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fashion">Móda a oblečení</SelectItem>
                <SelectItem value="electronics">Elektronika</SelectItem>
                <SelectItem value="home_garden">Dům a zahrada</SelectItem>
                <SelectItem value="beauty">Krása a kosmetika</SelectItem>
                <SelectItem value="sports">Sport a fitness</SelectItem>
                <SelectItem value="books_media">Knihy a média</SelectItem>
                <SelectItem value="food_beverages">Potraviny a nápoje</SelectItem>
                <SelectItem value="automotive">Auto-moto</SelectItem>
                <SelectItem value="toys_kids">Hračky a děti</SelectItem>
                <SelectItem value="jewelry">Šperky a hodinky</SelectItem>
                <SelectItem value="general">Obecně/Mix kategorií</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="business_size" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Velikost podnikání <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.business_size as string || ''} onValueChange={(value) => handleInputChange('business_size', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte velikost" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="solo">Sólo podnikatel</SelectItem>
                <SelectItem value="small_team">Malý tým (2-10 lidí)</SelectItem>
                <SelectItem value="medium">Střední firma (11-50 lidí)</SelectItem>
                <SelectItem value="large">Velká firma (50+ lidí)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="audit_focus" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Zaměření auditu
            </Label>
            <Textarea
              id="audit_focus"
              placeholder="Na co se chcete zaměřit? (např. UX, konverze, SEO...)"
              value={formData.audit_focus as string || ''}
              onChange={(e) => handleInputChange('audit_focus', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
        </div>
      );

    case 'analyza-produktu':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="product_input_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Způsob zadání produktu <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.product_input_type as string || ''} onValueChange={(value) => handleInputChange('product_input_type', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jak chcete produkt zadat" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="url">URL produktu</SelectItem>
                <SelectItem value="image">Nahrát obrázek</SelectItem>
                <SelectItem value="description">Textový popis</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {formData.product_input_type === 'url' && (
            <div>
              <Label htmlFor="product_url" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                URL produktu <span className="text-red-500">*</span>
              </Label>
              <Input
                id="product_url"
                type="url"
                placeholder="https://example.com/produkt"
                value={formData.product_url as string || ''}
                onChange={(e) => handleInputChange('product_url', e.target.value)}
                className="mt-2"
              />
            </div>
          )}
          {formData.product_input_type === 'image' && (
            <div>
              <Label htmlFor="product_image" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Obrázek produktu <span className="text-red-500">*</span>
              </Label>
              <Input
                id="product_image"
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    handleInputChange('product_image', file);
                  }
                }}
                className="mt-2"
              />
            </div>
          )}
          {formData.product_input_type === 'description' && (
            <div>
              <Label htmlFor="product_description" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Popis produktu <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="product_description"
                placeholder="Popište produkt, který chcete analyzovat..."
                value={formData.product_description as string || ''}
                onChange={(e) => handleInputChange('product_description', e.target.value)}
                rows={4}
                className="mt-2 resize-none"
              />
            </div>
          )}
          <div>
            <Label htmlFor="analysis_purpose" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Účel analýzy <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.analysis_purpose as string || ''} onValueChange={(value) => handleInputChange('analysis_purpose', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte účel" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="selling">Příprava k prodeji</SelectItem>
                <SelectItem value="buying">Rozhodnutí o nákupu</SelectItem>
                <SelectItem value="market_research">Výzkum trhu</SelectItem>
                <SelectItem value="pricing">Stanovení ceny</SelectItem>
                <SelectItem value="competition">Konkurenční analýza</SelectItem>
                <SelectItem value="improvement">Vylepšení produktu</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="target_market" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Cílový trh
            </Label>
            <Input
              id="target_market"
              placeholder="Např. český trh, mladí lidé, B2B..."
              value={formData.target_market as string || ''}
              onChange={(e) => handleInputChange('target_market', e.target.value)}
              className="mt-2"
            />
          </div>
        </div>
      );

    case 'ai-chatbot':
      return (
        <div className="space-y-6">
          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="text-amber-600 dark:text-amber-400">🚧</div>
              <h4 className="font-semibold text-amber-800 dark:text-amber-200">AI Chatbot - Připravuje se</h4>
            </div>
            <p className="text-sm text-amber-700 dark:text-amber-300 mb-3">
              Tato funkce je ve vývoji a bude brzy dostupná.
            </p>
            <div className="text-sm text-amber-600 dark:text-amber-400">
              <p className="font-medium mb-2">AI Chatbot bude umět:</p>
              <ul className="list-disc list-inside space-y-1 text-xs">
                <li>Automaticky odpovídat na dotazy zákazníků</li>
                <li>Pomáhat s výběrem produktů</li>
                <li>Řešit reklamace a stížnosti</li>
                <li>Poskytovat informace o objednávkách</li>
                <li>Sbírat kontaktní údaje potenciálních zákazníků</li>
              </ul>
              <p className="mt-3 font-medium">Očekávaný termín spuštění: Q2 2024</p>
            </div>
          </div>
          <div>
            <Label htmlFor="contact_email" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Email pro informace o dostupnosti
            </Label>
            <Input
              id="contact_email"
              type="email"
              placeholder="vas@email.cz"
              value={formData.contact_email as string || ''}
              onChange={(e) => handleInputChange('contact_email', e.target.value)}
              className="mt-2"
            />
          </div>
        </div>
      );

    case 'eshop-newsletter':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="newsletter_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ newsletteru <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.newsletter_type as string || ''} onValueChange={(value) => handleInputChange('newsletter_type', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte typ newsletteru" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="product_launch">Představení nového produktu</SelectItem>
                <SelectItem value="sale_promo">Akce a slevy</SelectItem>
                <SelectItem value="seasonal">Sezónní nabídka</SelectItem>
                <SelectItem value="abandoned_cart">Opuštěný košík</SelectItem>
                <SelectItem value="back_in_stock">Produkt zpět na skladě</SelectItem>
                <SelectItem value="monthly_roundup">Měsíční přehled</SelectItem>
                <SelectItem value="loyalty_program">Věrnostní program</SelectItem>
                <SelectItem value="educational">Edukaní obsah</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Cílová skupina <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.target_audience as string || ''} onValueChange={(value) => handleInputChange('target_audience', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte cílovou skupinu" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new_customers">Noví zákazníci</SelectItem>
                <SelectItem value="existing_customers">Stávající zákazníci</SelectItem>
                <SelectItem value="vip_customers">VIP zákazníci</SelectItem>
                <SelectItem value="inactive_customers">Neaktivní zákazníci</SelectItem>
                <SelectItem value="cart_abandoners">Opustili košík</SelectItem>
                <SelectItem value="all_subscribers">Všichni odběratelé</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="products_to_feature" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Produkty k představení <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="products_to_feature"
              placeholder="Uveďte produkty, které chcete v newsletteru představit..."
              value={formData.products_to_feature as string || ''}
              onChange={(e) => handleInputChange('products_to_feature', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="special_offer" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Speciální nabídka
            </Label>
            <Textarea
              id="special_offer"
              placeholder="Popište akční nabídku, slevu nebo bonus..."
              value={formData.special_offer as string || ''}
              onChange={(e) => handleInputChange('special_offer', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
        </div>
      );

    case 'faq-generator':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="product_category" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Kategorie produktů <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.product_category as string || ''} onValueChange={(value) => handleInputChange('product_category', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte kategorii" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="electronics">Elektronika</SelectItem>
                <SelectItem value="clothing">Oblečení</SelectItem>
                <SelectItem value="home_garden">Dům a zahrada</SelectItem>
                <SelectItem value="beauty">Krása a kosmetika</SelectItem>
                <SelectItem value="sports">Sport a volný čas</SelectItem>
                <SelectItem value="books">Knihy</SelectItem>
                <SelectItem value="food">Potraviny</SelectItem>
                <SelectItem value="toys">Hračky</SelectItem>
                <SelectItem value="automotive">Auto-moto</SelectItem>
                <SelectItem value="jewelry">Šperky</SelectItem>
                <SelectItem value="general">Obecné/Mix kategorií</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="business_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ obchodu <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.business_type as string || ''} onValueChange={(value) => handleInputChange('business_type', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte typ" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="b2c">B2C (pro koncové zákazníky)</SelectItem>
                <SelectItem value="b2b">B2B (pro firmy)</SelectItem>
                <SelectItem value="mixed">Smíšené (B2C + B2B)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="shipping_info" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Informace o dopravě <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="shipping_info"
              placeholder="Popište vaše možnosti dopravy (Česká pošta, Zásilkovna, DPD...)..."
              value={formData.shipping_info as string || ''}
              onChange={(e) => handleInputChange('shipping_info', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="payment_methods" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Platební metody <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="payment_methods"
              placeholder="Uveďte dostupné platební metody (karta, převod, hotově...)..."
              value={formData.payment_methods as string || ''}
              onChange={(e) => handleInputChange('payment_methods', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
        </div>
      );

    case 'product-reviews-response':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="review_text" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Text recenze <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="review_text"
              placeholder="Vložte zde text recenze, na kterou chcete odpovědět..."
              value={formData.review_text as string || ''}
              onChange={(e) => handleInputChange('review_text', e.target.value)}
              rows={4}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="review_rating" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Hodnocení recenze <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.review_rating as string || ''} onValueChange={(value) => handleInputChange('review_rating', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Počet hvězd" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">⭐⭐⭐⭐⭐ (5 hvězd)</SelectItem>
                <SelectItem value="4">⭐⭐⭐⭐ (4 hvězdy)</SelectItem>
                <SelectItem value="3">⭐⭐⭐ (3 hvězdy)</SelectItem>
                <SelectItem value="2">⭐⭐ (2 hvězdy)</SelectItem>
                <SelectItem value="1">⭐ (1 hvězda)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="response_tone" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Ton odpovědi <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.response_tone as string || ''} onValueChange={(value) => handleInputChange('response_tone', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte ton" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="grateful">Vděčný a pozitivní</SelectItem>
                <SelectItem value="professional">Profesionální</SelectItem>
                <SelectItem value="friendly">Přátelský</SelectItem>
                <SelectItem value="apologetic">Omluvný (u negativních recenzí)</SelectItem>
                <SelectItem value="constructive">Konstruktivní</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="specific_points" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Konkrétní body k zmínění
            </Label>
            <Textarea
              id="specific_points"
              placeholder="Co konkrétně chcete zmínit v odpovědi? (náprava problému, děkovné slova...)"
              value={formData.specific_points as string || ''}
              onChange={(e) => handleInputChange('specific_points', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
        </div>
      );

    case 'return-exchange-email':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="request_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ požadavku <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.request_type as string || ''} onValueChange={(value) => handleInputChange('request_type', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte typ" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="return">Vrácení zboží</SelectItem>
                <SelectItem value="exchange">Výměna zboží</SelectItem>
                <SelectItem value="refund">Žádost o refund</SelectItem>
                <SelectItem value="damaged">Poškozené zboží</SelectItem>
                <SelectItem value="wrong_item">Špatné zboží</SelectItem>
                <SelectItem value="defective">Vadné zboží</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="customer_message" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Zpráva od zákazníka <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="customer_message"
              placeholder="Vložte původní zprávu od zákazníka s požadavkem na vrácení/výměnu..."
              value={formData.customer_message as string || ''}
              onChange={(e) => handleInputChange('customer_message', e.target.value)}
              rows={4}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="order_number" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Číslo objednávky
            </Label>
            <Input
              id="order_number"
              placeholder="Např. #2024001234"
              value={formData.order_number as string || ''}
              onChange={(e) => handleInputChange('order_number', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="resolution_offer" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Nabízené řešení
            </Label>
            <Textarea
              id="resolution_offer"
              placeholder="Jaké řešení nabízíte? (vrácení peněz, nové zboží, sleva...)"
              value={formData.resolution_offer as string || ''}
              onChange={(e) => handleInputChange('resolution_offer', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
        </div>
      );

    case 'cross-sell-recommendations':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="main_product" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Hlavní produkt <span className="text-red-500">*</span>
            </Label>
            <Input
              id="main_product"
              placeholder="Název produktu, ke kterému hledáte doporučení..."
              value={formData.main_product as string || ''}
              onChange={(e) => handleInputChange('main_product', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="product_category" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Kategorie <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.product_category as string || ''} onValueChange={(value) => handleInputChange('product_category', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte kategorii" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="electronics">Elektronika</SelectItem>
                <SelectItem value="clothing">Oblečení</SelectItem>
                <SelectItem value="home_garden">Dům a zahrada</SelectItem>
                <SelectItem value="beauty">Krása a kosmetika</SelectItem>
                <SelectItem value="sports">Sport a volný čas</SelectItem>
                <SelectItem value="food">Potraviny</SelectItem>
                <SelectItem value="automotive">Auto-moto</SelectItem>
                <SelectItem value="books">Knihy</SelectItem>
                <SelectItem value="toys">Hračky</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="target_customer" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ zákazníka <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.target_customer as string || ''} onValueChange={(value) => handleInputChange('target_customer', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte typ zákazníka" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="budget_conscious">Šetřivý (hledá výhodné ceny)</SelectItem>
                <SelectItem value="premium">Prémiový (chce kvalitu)</SelectItem>
                <SelectItem value="convenience">Praktický (chce pohodlí)</SelectItem>
                <SelectItem value="tech_savvy">Tech-savvy (zajímá se o novinky)</SelectItem>
                <SelectItem value="family">Rodinný (nakupuje pro rodinu)</SelectItem>
                <SelectItem value="professional">Profesionální (potřeby do práce)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="available_products" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Dostupné produkty
            </Label>
            <Textarea
              id="available_products"
              placeholder="Uveďte další produkty z vašeho sortimentu, které byste chtěli doporučit..."
              value={formData.available_products as string || ''}
              onChange={(e) => handleInputChange('available_products', e.target.value)}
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