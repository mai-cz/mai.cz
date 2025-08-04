import React from 'react';
import { Input } from '../../../ui/input';
import { Textarea } from '../../../ui/textarea';
import { Label } from '../../../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../ui/select';
import { Switch } from '../../../ui/switch';
import { commonThemeClasses } from '@/lib/theme-colors';

/**
 * Legacy form fields for functions that haven't been migrated to the new modular system yet.
 * These will be gradually migrated to individual form field components.
 * 
 * TODO: Gradually migrate each form to dedicated components in form-fields/ directory
 */

interface LegacyFormFieldsProps {
  type: string;
  formData: Record<string, any>;
  handleInputChange: (field: string, value: any) => void;
}

export const LegacyFormFields: React.FC<LegacyFormFieldsProps> = ({
  type,
  formData,
  handleInputChange
}) => {
  switch (type) {
    case 'facebook':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="topic" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Téma příspěvku <span className="text-red-500">*</span>
            </Label>
            <Input
              id="topic"
              placeholder="Např. nový produkt, událost, tip..."
              value={formData.topic as string || ''}
              onChange={(e) => handleInputChange('topic', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="tone" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Ton komunikace</Label>
            <Select value={formData.tone as string || ''} onValueChange={(value) => handleInputChange('tone', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte ton" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="friendly">Přátelský</SelectItem>
                <SelectItem value="professional">Profesionální</SelectItem>
                <SelectItem value="casual">Neformální</SelectItem>
                <SelectItem value="humorous">Humorný</SelectItem>
                <SelectItem value="inspirational">Inspirativní</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
            <Input
              id="target_audience"
              placeholder="Např. mladí lidé, rodiče, profesionálové..."
              value={formData.target_audience as string || ''}
              onChange={(e) => handleInputChange('target_audience', e.target.value)}
              className="mt-2"
            />
          </div>
          <div className={`flex items-center space-x-3 p-4 ${commonThemeClasses.highlightBlue} rounded-lg`}>
            <Switch
              id="include_hashtags"
              checked={formData.include_hashtags as boolean || false}
              onCheckedChange={(checked) => handleInputChange('include_hashtags', checked)}
            />
            <Label htmlFor="include_hashtags" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Zahrnout hashtags
            </Label>
          </div>
        </div>
      );

    case 'instagram':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="topic" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Téma postu <span className="text-red-500">*</span>
            </Label>
            <Input
              id="topic"
              placeholder="Např. lifestyle, móda, jídlo, cestování..."
              value={formData.topic as string || ''}
              onChange={(e) => handleInputChange('topic', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="style" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Styl</Label>
            <Select value={formData.style as string || ''} onValueChange={(value) => handleInputChange('style', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte styl" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="aesthetic">Estetický</SelectItem>
                <SelectItem value="minimal">Minimalistický</SelectItem>
                <SelectItem value="vibrant">Živý a barevný</SelectItem>
                <SelectItem value="storytelling">Storytelling</SelectItem>
                <SelectItem value="motivational">Motivační</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
            <Input
              id="target_audience"
              placeholder="Např. mladá generace 18-35, ženy 25-40..."
              value={formData.target_audience as string || ''}
              onChange={(e) => handleInputChange('target_audience', e.target.value)}
              className="mt-2"
            />
          </div>
          <div className={`flex items-center space-x-3 p-4 ${commonThemeClasses.highlightBlue} rounded-lg`}>
            <Switch
              id="include_hashtags"
              checked={formData.include_hashtags as boolean || false}
              onCheckedChange={(checked) => handleInputChange('include_hashtags', checked)}
            />
            <Label htmlFor="include_hashtags" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Zahrnout populární hashtags
            </Label>
          </div>
        </div>
      );

    case 'newsletter':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="topic" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Hlavní téma newsletteru <span className="text-red-500">*</span>
            </Label>
            <Input
              id="topic"
              placeholder="Např. měsíční update, produktové novinky..."
              value={formData.topic as string || ''}
              onChange={(e) => handleInputChange('topic', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="key_content" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Klíčový obsah</Label>
            <Textarea
              id="key_content"
              placeholder="Hlavní body, které chcete zahrnout..."
              value={formData.key_content as string || ''}
              onChange={(e) => handleInputChange('key_content', e.target.value)}
              rows={4}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="audience_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Typ publika</Label>
            <Select value={formData.audience_type as string || ''} onValueChange={(value) => handleInputChange('audience_type', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte typ" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="customers">Zákazníci</SelectItem>
                <SelectItem value="subscribers">Subscribers</SelectItem>
                <SelectItem value="employees">Zaměstnanci</SelectItem>
                <SelectItem value="partners">Partneři</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="call_to_action" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Call-to-action</Label>
            <Input
              id="call_to_action"
              placeholder="Např. navštivte web, koupit produkt, registrovat se..."
              value={formData.call_to_action as string || ''}
              onChange={(e) => handleInputChange('call_to_action', e.target.value)}
              className="mt-2"
            />
          </div>
          <div className={`flex items-center space-x-3 p-4 ${commonThemeClasses.highlightBlue} rounded-lg`}>
            <Switch
              id="include_personalization"
              checked={formData.include_personalization as boolean || false}
              onCheckedChange={(checked) => handleInputChange('include_personalization', checked)}
            />
            <Label htmlFor="include_personalization" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Personalizované oslovení
            </Label>
          </div>
        </div>
      );

    case 'product':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="product_name" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Název produktu <span className="text-red-500">*</span>
            </Label>
            <Input
              id="product_name"
              placeholder="Např. iPhone 15 Pro, Nike Air Max..."
              value={formData.product_name as string || ''}
              onChange={(e) => handleInputChange('product_name', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="product_features" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Klíčové vlastnosti</Label>
            <Textarea
              id="product_features"
              placeholder="Hlavní vlastnosti a benefity produktu..."
              value={formData.product_features as string || ''}
              onChange={(e) => handleInputChange('product_features', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
            <Input
              id="target_audience"
              placeholder="Např. mladí profesionálové, rodiče, sportovci..."
              value={formData.target_audience as string || ''}
              onChange={(e) => handleInputChange('target_audience', e.target.value)}
              className="mt-2"
            />
          </div>
          <div className={`flex items-center space-x-3 p-4 ${commonThemeClasses.highlightBlue} rounded-lg`}>
            <Switch
              id="include_seo"
              checked={formData.include_seo as boolean || false}
              onCheckedChange={(checked) => handleInputChange('include_seo', checked)}
            />
            <Label htmlFor="include_seo" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              SEO optimalizace
            </Label>
          </div>
        </div>
      );

    case 'ads':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="campaign_goal" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Cíl kampaně <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.campaign_goal as string || ''} onValueChange={(value) => handleInputChange('campaign_goal', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte cíl" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="awareness">Povědomí o značce</SelectItem>
                <SelectItem value="traffic">Návštěvnost</SelectItem>
                <SelectItem value="leads">Generování leadů</SelectItem>
                <SelectItem value="sales">Prodeje</SelectItem>
                <SelectItem value="app_install">Instalace aplikace</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="product_service" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Produkt/služba</Label>
            <Input
              id="product_service"
              placeholder="Co inzerujete..."
              value={formData.product_service as string || ''}
              onChange={(e) => handleInputChange('product_service', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
            <Input
              id="target_audience"
              placeholder="Demografie, zájmy, chování..."
              value={formData.target_audience as string || ''}
              onChange={(e) => handleInputChange('target_audience', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="ad_platform" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Platforma</Label>
            <Select value={formData.ad_platform as string || ''} onValueChange={(value) => handleInputChange('ad_platform', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte platformu" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="google">Google Ads</SelectItem>
                <SelectItem value="facebook">Facebook Ads</SelectItem>
                <SelectItem value="instagram">Instagram Ads</SelectItem>
                <SelectItem value="linkedin">LinkedIn Ads</SelectItem>
                <SelectItem value="universal">Univerzální</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'blog':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="topic" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Téma článku <span className="text-red-500">*</span>
            </Label>
            <Input
              id="topic"
              placeholder="Např. AI v marketingu, tipy pro produktivitu..."
              value={formData.topic as string || ''}
              onChange={(e) => handleInputChange('topic', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="keywords" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Klíčová slova</Label>
            <Input
              id="keywords"
              placeholder="Klíčová slova oddělená čárkami..."
              value={formData.keywords as string || ''}
              onChange={(e) => handleInputChange('keywords', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="article_length" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Délka článku</Label>
            <Select value={formData.article_length as string || ''} onValueChange={(value) => handleInputChange('article_length', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte délku" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="short">Krátký (500-800 slov)</SelectItem>
                <SelectItem value="medium">Střední (800-1500 slov)</SelectItem>
                <SelectItem value="long">Dlouhý (1500+ slov)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
            <Input
              id="target_audience"
              placeholder="Pro koho článek píšete..."
              value={formData.target_audience as string || ''}
              onChange={(e) => handleInputChange('target_audience', e.target.value)}
              className="mt-2"
            />
          </div>
          <div className={`flex items-center space-x-3 p-4 ${commonThemeClasses.highlightBlue} rounded-lg`}>
            <Switch
              id="include_seo"
              checked={formData.include_seo as boolean || false}
              onCheckedChange={(checked) => handleInputChange('include_seo', checked)}
            />
            <Label htmlFor="include_seo" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              SEO optimalizace
            </Label>
          </div>
        </div>
      );

    case 'youtube':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="video_topic" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Téma videa <span className="text-red-500">*</span>
            </Label>
            <Input
              id="video_topic"
              placeholder="Např. tutorial, recenze, vlog..."
              value={formData.video_topic as string || ''}
              onChange={(e) => handleInputChange('video_topic', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="video_length" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Délka videa</Label>
            <Select value={formData.video_length as string || ''} onValueChange={(value) => handleInputChange('video_length', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte délku" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="short">Krátké (pod 5 minut)</SelectItem>
                <SelectItem value="medium">Střední (5-15 minut)</SelectItem>
                <SelectItem value="long">Dlouhé (15+ minut)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
            <Input
              id="target_audience"
              placeholder="Věková skupina, zájmy..."
              value={formData.target_audience as string || ''}
              onChange={(e) => handleInputChange('target_audience', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="key_points" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Hlavní body</Label>
            <Textarea
              id="key_points"
              placeholder="Klíčové body, které chcete ve videu pokrýt..."
              value={formData.key_points as string || ''}
              onChange={(e) => handleInputChange('key_points', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div className={`flex items-center space-x-3 p-4 ${commonThemeClasses.highlightBlue} rounded-lg`}>
            <Switch
              id="include_hooks"
              checked={formData.include_hooks as boolean || false}
              onCheckedChange={(checked) => handleInputChange('include_hooks', checked)}
            />
            <Label htmlFor="include_hooks" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Poutavé hooky a CTA
            </Label>
          </div>
        </div>
      );

    case 'tiktok':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="video_concept" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Koncept videa <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.video_concept as string || ''} onValueChange={(value) => handleInputChange('video_concept', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte koncept" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="dance">Tanec</SelectItem>
                <SelectItem value="comedy">Komedie</SelectItem>
                <SelectItem value="tutorial">Tutorial</SelectItem>
                <SelectItem value="transition">Přechod</SelectItem>
                <SelectItem value="storytelling">Příběh</SelectItem>
                <SelectItem value="trending">Aktuální trend</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="niche" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Niche/téma</Label>
            <Input
              id="niche"
              placeholder="Např. fitness, móda, tech, vaření..."
              value={formData.niche as string || ''}
              onChange={(e) => handleInputChange('niche', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
            <Input
              id="target_audience"
              placeholder="Gen Z, mileniálové, teenageři..."
              value={formData.target_audience as string || ''}
              onChange={(e) => handleInputChange('target_audience', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="mood" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Nálada videa</Label>
            <Select value={formData.mood as string || ''} onValueChange={(value) => handleInputChange('mood', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte náladu" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="energetic">Energické</SelectItem>
                <SelectItem value="chill">Klidné</SelectItem>
                <SelectItem value="funny">Vtipné</SelectItem>
                <SelectItem value="inspiring">Inspirativní</SelectItem>
                <SelectItem value="trendy">Trendy</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className={`flex items-center space-x-3 p-4 ${commonThemeClasses.highlightBlue} rounded-lg`}>
            <Switch
              id="include_hashtags"
              checked={formData.include_hashtags as boolean || false}
              onCheckedChange={(checked) => handleInputChange('include_hashtags', checked)}
            />
            <Label htmlFor="include_hashtags" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Trendy hashtags
            </Label>
          </div>
        </div>
      );

    case 'content-ideas':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="industry" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Odvětví/obor <span className="text-red-500">*</span>
            </Label>
            <Input
              id="industry"
              placeholder="Např. technologie, zdraví, finance..."
              value={formData.industry as string || ''}
              onChange={(e) => handleInputChange('industry', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="content_type" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Typ obsahu</Label>
            <Select value={formData.content_type as string || ''} onValueChange={(value) => handleInputChange('content_type', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte typ" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="social_media">Sociální sítě</SelectItem>
                <SelectItem value="blog">Blog články</SelectItem>
                <SelectItem value="video">Video obsah</SelectItem>
                <SelectItem value="email">Email marketing</SelectItem>
                <SelectItem value="mixed">Smíšený obsah</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
            <Input
              id="target_audience"
              placeholder="Demografické údaje, zájmy..."
              value={formData.target_audience as string || ''}
              onChange={(e) => handleInputChange('target_audience', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="goals" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cíle obsahu</Label>
            <Textarea
              id="goals"
              placeholder="Co chcete dosáhnout? Engagement, prodeje, povědomí..."
              value={formData.goals as string || ''}
              onChange={(e) => handleInputChange('goals', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="ideas_count" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Počet nápadů</Label>
            <Select value={formData.ideas_count as string || ''} onValueChange={(value) => handleInputChange('ideas_count', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Kolik nápadů?" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10 nápadů</SelectItem>
                <SelectItem value="20">20 nápadů</SelectItem>
                <SelectItem value="30">30 nápadů (měsíc)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'ad-image-generator':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="product_name" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Produkt/Služba <span className="text-red-500">*</span>
            </Label>
            <Input
              id="product_name"
              placeholder="Např. online kurz, aplikace, služby..."
              value={formData.product_name as string || ''}
              onChange={(e) => handleInputChange('product_name', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="style" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Styl obrázku</Label>
            <Select value={formData.style as string || ''} onValueChange={(value) => handleInputChange('style', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte styl" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="moderní a přitažlivý">Moderní a přitažlivý</SelectItem>
                <SelectItem value="profesionální">Profesionální</SelectItem>
                <SelectItem value="minimalistický">Minimalistický</SelectItem>
                <SelectItem value="kreativní a barevný">Kreativní a barevný</SelectItem>
                <SelectItem value="elegantní">Elegantní</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="target_audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Cílová skupina</Label>
            <Input
              id="target_audience"
              placeholder="Věk, zájmy, demografika..."
              value={formData.target_audience as string || ''}
              onChange={(e) => handleInputChange('target_audience', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="image_format" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Formát obrázku</Label>
            <Select value={formData.image_format as string || ''} onValueChange={(value) => handleInputChange('image_format', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte formát" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="landscape">Landscape (1344x768)</SelectItem>
                <SelectItem value="square">Square (1024x1024)</SelectItem>
                <SelectItem value="portrait">Portrait (768x1344)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="primary_color" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Hlavní barva</Label>
            <Input
              id="primary_color"
              placeholder="Např. modrá, červená, #FF5733..."
              value={formData.primary_color as string || ''}
              onChange={(e) => handleInputChange('primary_color', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="call_to_action" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Call-to-action text</Label>
            <Input
              id="call_to_action"
              placeholder="Např. Koupit nyní, Zjistit více..."
              value={formData.call_to_action as string || ''}
              onChange={(e) => handleInputChange('call_to_action', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="primary_message" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Hlavní zpráva</Label>
            <Textarea
              id="primary_message"
              placeholder="Hlavní text, který má být na obrázku..."
              value={formData.primary_message as string || ''}
              onChange={(e) => handleInputChange('primary_message', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="color_scheme" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Barevné schéma</Label>
            <Select value={formData.color_scheme as string || ''} onValueChange={(value) => handleInputChange('color_scheme', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Preferované barvy" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="blue_white">Modrá & bílá</SelectItem>
                <SelectItem value="red_black">Červená & černá</SelectItem>
                <SelectItem value="green_white">Zelená & bílá</SelectItem>
                <SelectItem value="purple_gold">Fialová & zlatá</SelectItem>
                <SelectItem value="brand_colors">Barvy mé značky</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'video-transcription':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="video_url" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              URL videa <span className="text-red-500">*</span>
            </Label>
            <Input
              id="video_url"
              placeholder="https://youtube.com/watch?v=... nebo https://vimeo.com/..."
              value={formData.video_url as string || ''}
              onChange={(e) => handleInputChange('video_url', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="language" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Jazyk videa</Label>
            <Select value={formData.language as string || ''} onValueChange={(value) => handleInputChange('language', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jazyk mluvené řeči" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cs">Čeština</SelectItem>
                <SelectItem value="en">Angličtina</SelectItem>
                <SelectItem value="de">Němčina</SelectItem>
                <SelectItem value="fr">Francouzština</SelectItem>
                <SelectItem value="auto">Automatická detekce</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="include_timestamps"
                checked={formData.include_timestamps as boolean || false}
                onChange={(e) => handleInputChange('include_timestamps', e.target.checked)}
                className="rounded"
              />
              <Label htmlFor="include_timestamps">Zahrnout časové značky</Label>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="speaker_labels"
                checked={formData.speaker_labels as boolean || false}
                onChange={(e) => handleInputChange('speaker_labels', e.target.checked)}
                className="rounded"
              />
              <Label htmlFor="speaker_labels">Rozlišovat řečníky</Label>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="generate_summary"
                checked={formData.generate_summary as boolean || false}
                onChange={(e) => handleInputChange('generate_summary', e.target.checked)}
                className="rounded"
              />
              <Label htmlFor="generate_summary">Generovat shrnutí</Label>
            </div>
          </div>
        </div>
      );

    default:
      return null; // Let the main component handle default case
  }
};