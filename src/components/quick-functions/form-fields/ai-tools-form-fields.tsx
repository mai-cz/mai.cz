import React from 'react';
import { Input } from '../../ui/input';
import { Textarea } from '../../ui/textarea';
import { Label } from '../../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { Switch } from '../../ui/switch';
import { commonThemeClasses } from '@/lib/theme-colors';

interface FormData {
  [key: string]: string | boolean | File;
}

interface AiToolsFormFieldsProps {
  type: string;
  formData: FormData;
  handleInputChange: (field: string, value: string | boolean | File) => void;
}

export const AiToolsFormFields: React.FC<AiToolsFormFieldsProps> = ({
  type,
  formData,
  handleInputChange
}) => {
  const headingPrimary = 'text-slate-900 dark:text-slate-100';
  const highlightBlue = 'bg-blue-50 dark:bg-blue-900/30';

  switch (type) {
    case 'email':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="original_email" className={`text-sm font-medium ${headingPrimary}`}>
              Původní email <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="original_email"
              placeholder="Vložte text emailu, na který chcete odpovědět..."
              value={formData.original_email as string || ''}
              onChange={(e) => handleInputChange('original_email', e.target.value)}
              rows={4}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="response_tone" className={`text-sm font-medium ${headingPrimary}`}>Ton odpovědi</Label>
            <Select value={formData.response_tone as string || ''} onValueChange={(value) => handleInputChange('response_tone', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte ton" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="professional">Profesionální</SelectItem>
                <SelectItem value="friendly">Přátelský</SelectItem>
                <SelectItem value="formal">Formální</SelectItem>
                <SelectItem value="brief">Stručný</SelectItem>
                <SelectItem value="detailed">Detailní</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="key_points" className={`text-sm font-medium ${headingPrimary}`}>Klíčové body k zmínění</Label>
            <Textarea
              id="key_points"
              placeholder="Např. termín dodávky, cena, další kroky..."
              value={formData.key_points as string || ''}
              onChange={(e) => handleInputChange('key_points', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
        </div>
      );

    case 'linkedin-post':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="topic" className={`text-sm font-medium ${headingPrimary}`}>
              Téma příspěvku <span className="text-red-500">*</span>
            </Label>
            <Input
              id="topic"
              placeholder="Např. profesní úspěch, tip, zkušenost..."
              value={formData.topic as string || ''}
              onChange={(e) => handleInputChange('topic', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="post_type" className={`text-sm font-medium ${headingPrimary}`}>Typ příspěvku</Label>
            <Select value={formData.post_type as string || ''} onValueChange={(value) => handleInputChange('post_type', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte typ" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="insight">Osobní náhled</SelectItem>
                <SelectItem value="tip">Praktický tip</SelectItem>
                <SelectItem value="story">Příběh/zkušenost</SelectItem>
                <SelectItem value="question">Otázka pro engagement</SelectItem>
                <SelectItem value="announcement">Oznámení</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="target_audience" className={`text-sm font-medium ${headingPrimary}`}>Cílová skupina</Label>
            <Input
              id="target_audience"
              placeholder="Např. podnikatelé, HR manažeři, developeři..."
              value={formData.target_audience as string || ''}
              onChange={(e) => handleInputChange('target_audience', e.target.value)}
              className="mt-2"
            />
          </div>
          <div className={`flex items-center space-x-3 p-4 ${highlightBlue} rounded-lg`}>
            <Switch
              id="include_hashtags"
              checked={formData.include_hashtags as boolean || false}
              onCheckedChange={(checked) => handleInputChange('include_hashtags', checked)}
            />
            <Label htmlFor="include_hashtags" className={`text-sm font-medium ${headingPrimary}`}>
              Přidat relevantní hashtags
            </Label>
          </div>
        </div>
      );

    case 'facebook':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="topic" className={`text-sm font-medium ${headingPrimary}`}>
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
            <Label htmlFor="tone" className={`text-sm font-medium ${headingPrimary}`}>Ton komunikace</Label>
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
            <Label htmlFor="target_audience" className={`text-sm font-medium ${headingPrimary}`}>Cílová skupina</Label>
            <Input
              id="target_audience"
              placeholder="Např. mladí lidé, rodiče, profesionálové..."
              value={formData.target_audience as string || ''}
              onChange={(e) => handleInputChange('target_audience', e.target.value)}
              className="mt-2"
            />
          </div>
          <div className={`flex items-center space-x-3 p-4 ${highlightBlue} rounded-lg`}>
            <Switch
              id="include_hashtags"
              checked={formData.include_hashtags as boolean || false}
              onCheckedChange={(checked) => handleInputChange('include_hashtags', checked)}
            />
            <Label htmlFor="include_hashtags" className={`text-sm font-medium ${headingPrimary}`}>
              Zahrnout hashtags
            </Label>
          </div>
        </div>
      );

    case 'instagram':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="topic" className={`text-sm font-medium ${headingPrimary}`}>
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
            <Label htmlFor="style" className={`text-sm font-medium ${headingPrimary}`}>Styl</Label>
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
            <Label htmlFor="target_audience" className={`text-sm font-medium ${headingPrimary}`}>Cílová skupina</Label>
            <Input
              id="target_audience"
              placeholder="Např. mladá generace 18-35, ženy 25-40..."
              value={formData.target_audience as string || ''}
              onChange={(e) => handleInputChange('target_audience', e.target.value)}
              className="mt-2"
            />
          </div>
          <div className={`flex items-center space-x-3 p-4 ${highlightBlue} rounded-lg`}>
            <Switch
              id="include_hashtags"
              checked={formData.include_hashtags as boolean || false}
              onCheckedChange={(checked) => handleInputChange('include_hashtags', checked)}
            />
            <Label htmlFor="include_hashtags" className={`text-sm font-medium ${headingPrimary}`}>
              Zahrnout populární hashtags
            </Label>
          </div>
        </div>
      );

    case 'sms-message':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="message_purpose" className={`text-sm font-medium ${headingPrimary}`}>
              Účel zprávy <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.message_purpose as string || ''} onValueChange={(value) => handleInputChange('message_purpose', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte účel" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="appointment">Domluva schůzky</SelectItem>
                <SelectItem value="reminder">Připomínka</SelectItem>
                <SelectItem value="confirmation">Potvrzení</SelectItem>
                <SelectItem value="follow_up">Follow-up</SelectItem>
                <SelectItem value="invitation">Pozvánka</SelectItem>
                <SelectItem value="update">Aktualizace</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="context" className={`text-sm font-medium ${headingPrimary}`}>Kontext/detaily</Label>
            <Textarea
              id="context"
              placeholder="Např. termín, místo, důležité informace..."
              value={formData.context as string || ''}
              onChange={(e) => handleInputChange('context', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="recipient_type" className={`text-sm font-medium ${headingPrimary}`}>Typ příjemce</Label>
            <Select value={formData.recipient_type as string || ''} onValueChange={(value) => handleInputChange('recipient_type', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Komu píšete" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="client">Klient</SelectItem>
                <SelectItem value="colleague">Kolega</SelectItem>
                <SelectItem value="friend">Přítel</SelectItem>
                <SelectItem value="family">Rodina</SelectItem>
                <SelectItem value="business">Obchodní partner</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'newsletter':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="topic" className={`text-sm font-medium ${headingPrimary}`}>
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
            <Label htmlFor="key_content" className={`text-sm font-medium ${headingPrimary}`}>Klíčový obsah</Label>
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
            <Label htmlFor="audience_type" className={`text-sm font-medium ${headingPrimary}`}>Typ publika</Label>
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
            <Label htmlFor="call_to_action" className={`text-sm font-medium ${headingPrimary}`}>Call-to-action</Label>
            <Input
              id="call_to_action"
              placeholder="Např. navštivte web, koupit produkt, registrovat se..."
              value={formData.call_to_action as string || ''}
              onChange={(e) => handleInputChange('call_to_action', e.target.value)}
              className="mt-2"
            />
          </div>
          <div className={`flex items-center space-x-3 p-4 ${highlightBlue} rounded-lg`}>
            <Switch
              id="include_personalization"
              checked={formData.include_personalization as boolean || false}
              onCheckedChange={(checked) => handleInputChange('include_personalization', checked)}
            />
            <Label htmlFor="include_personalization" className={`text-sm font-medium ${headingPrimary}`}>
              Personalizované oslovení
            </Label>
          </div>
        </div>
      );

    case 'product':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="product_name" className={`text-sm font-medium ${headingPrimary}`}>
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
            <Label htmlFor="product_features" className={`text-sm font-medium ${headingPrimary}`}>Klíčové vlastnosti</Label>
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
            <Label htmlFor="target_audience" className={`text-sm font-medium ${headingPrimary}`}>Cílová skupina</Label>
            <Input
              id="target_audience"
              placeholder="Např. mladí profesionálové, rodiče, sportovci..."
              value={formData.target_audience as string || ''}
              onChange={(e) => handleInputChange('target_audience', e.target.value)}
              className="mt-2"
            />
          </div>
          <div className={`flex items-center space-x-3 p-4 ${highlightBlue} rounded-lg`}>
            <Switch
              id="include_seo"
              checked={formData.include_seo as boolean || false}
              onCheckedChange={(checked) => handleInputChange('include_seo', checked)}
            />
            <Label htmlFor="include_seo" className={`text-sm font-medium ${headingPrimary}`}>
              SEO optimalizace
            </Label>
          </div>
        </div>
      );

    case 'ads':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="campaign_goal" className={`text-sm font-medium ${headingPrimary}`}>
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
            <Label htmlFor="product_service" className={`text-sm font-medium ${headingPrimary}`}>Produkt/služba</Label>
            <Input
              id="product_service"
              placeholder="Co inzerujete..."
              value={formData.product_service as string || ''}
              onChange={(e) => handleInputChange('product_service', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="target_audience" className={`text-sm font-medium ${headingPrimary}`}>Cílová skupina</Label>
            <Input
              id="target_audience"
              placeholder="Demografie, zájmy, chování..."
              value={formData.target_audience as string || ''}
              onChange={(e) => handleInputChange('target_audience', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="ad_platform" className={`text-sm font-medium ${headingPrimary}`}>Platforma</Label>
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
            <Label htmlFor="topic" className={`text-sm font-medium ${headingPrimary}`}>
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
            <Label htmlFor="keywords" className={`text-sm font-medium ${headingPrimary}`}>Klíčová slova</Label>
            <Input
              id="keywords"
              placeholder="Klíčová slova oddělená čárkami..."
              value={formData.keywords as string || ''}
              onChange={(e) => handleInputChange('keywords', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="article_length" className={`text-sm font-medium ${headingPrimary}`}>Délka článku</Label>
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
            <Label htmlFor="target_audience" className={`text-sm font-medium ${headingPrimary}`}>Cílová skupina</Label>
            <Input
              id="target_audience"
              placeholder="Pro koho článek píšete..."
              value={formData.target_audience as string || ''}
              onChange={(e) => handleInputChange('target_audience', e.target.value)}
              className="mt-2"
            />
          </div>
          <div className={`flex items-center space-x-3 p-4 ${highlightBlue} rounded-lg`}>
            <Switch
              id="include_seo"
              checked={formData.include_seo as boolean || false}
              onCheckedChange={(checked) => handleInputChange('include_seo', checked)}
            />
            <Label htmlFor="include_seo" className={`text-sm font-medium ${headingPrimary}`}>
              SEO optimalizace
            </Label>
          </div>
        </div>
      );

    case 'youtube':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="video_topic" className={`text-sm font-medium ${headingPrimary}`}>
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
            <Label htmlFor="video_length" className={`text-sm font-medium ${headingPrimary}`}>Délka videa</Label>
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
            <Label htmlFor="target_audience" className={`text-sm font-medium ${headingPrimary}`}>Cílová skupina</Label>
            <Input
              id="target_audience"
              placeholder="Věková skupina, zájmy..."
              value={formData.target_audience as string || ''}
              onChange={(e) => handleInputChange('target_audience', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="key_points" className={`text-sm font-medium ${headingPrimary}`}>Hlavní body</Label>
            <Textarea
              id="key_points"
              placeholder="Klíčové body, které chcete ve videu pokrýt..."
              value={formData.key_points as string || ''}
              onChange={(e) => handleInputChange('key_points', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div className={`flex items-center space-x-3 p-4 ${highlightBlue} rounded-lg`}>
            <Switch
              id="include_hooks"
              checked={formData.include_hooks as boolean || false}
              onCheckedChange={(checked) => handleInputChange('include_hooks', checked)}
            />
            <Label htmlFor="include_hooks" className={`text-sm font-medium ${headingPrimary}`}>
              Poutavé hooky a CTA
            </Label>
          </div>
        </div>
      );

    case 'tiktok':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="video_concept" className={`text-sm font-medium ${headingPrimary}`}>
              Koncept videa <span className="text-red-500">*</span>
            </Label>
            <Input
              id="video_concept"
              placeholder="Např. dance, comedy, tutorial, trend..."
              value={formData.video_concept as string || ''}
              onChange={(e) => handleInputChange('video_concept', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="target_audience" className={`text-sm font-medium ${headingPrimary}`}>Cílová skupina</Label>
            <Input
              id="target_audience"
              placeholder="Gen Z, mileniálové, teenageři..."
              value={formData.target_audience as string || ''}
              onChange={(e) => handleInputChange('target_audience', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="mood" className={`text-sm font-medium ${headingPrimary}`}>Nálada videa</Label>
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
          <div>
            <Label htmlFor="hook_ideas" className={`text-sm font-medium ${headingPrimary}`}>Nápady na hook</Label>
            <Textarea
              id="hook_ideas"
              placeholder="Jak chcete začít video, aby to lidi zaujalo..."
              value={formData.hook_ideas as string || ''}
              onChange={(e) => handleInputChange('hook_ideas', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
          <div className={`flex items-center space-x-3 p-4 ${highlightBlue} rounded-lg`}>
            <Switch
              id="include_hashtags"
              checked={formData.include_hashtags as boolean || false}
              onCheckedChange={(checked) => handleInputChange('include_hashtags', checked)}
            />
            <Label htmlFor="include_hashtags" className={`text-sm font-medium ${headingPrimary}`}>
              Trendy hashtags
            </Label>
          </div>
        </div>
      );

    case 'content-ideas':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="industry" className={`text-sm font-medium ${headingPrimary}`}>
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
            <Label htmlFor="content_type" className={`text-sm font-medium ${headingPrimary}`}>Typ obsahu</Label>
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
            <Label htmlFor="target_audience" className={`text-sm font-medium ${headingPrimary}`}>Cílová skupina</Label>
            <Input
              id="target_audience"
              placeholder="Věková skupina, demografie, zájmy..."
              value={formData.target_audience as string || ''}
              onChange={(e) => handleInputChange('target_audience', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="goals" className={`text-sm font-medium ${headingPrimary}`}>Cíle obsahu</Label>
            <Textarea
              id="goals"
              placeholder="Co chcete dosáhnout? Zvýšit povědomí, prodeje, engagement..."
              value={formData.goals as string || ''}
              onChange={(e) => handleInputChange('goals', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
        </div>
      );

    case 'ad-image-generator':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="product_name" className={`text-sm font-medium ${headingPrimary}`}>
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
            <Label htmlFor="style" className={`text-sm font-medium ${headingPrimary}`}>Styl obrázku</Label>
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
            <Label htmlFor="target_audience" className={`text-sm font-medium ${headingPrimary}`}>Cílová skupina</Label>
            <Input
              id="target_audience"
              placeholder="Komu je produkt určen..."
              value={formData.target_audience as string || ''}
              onChange={(e) => handleInputChange('target_audience', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="call_to_action" className={`text-sm font-medium ${headingPrimary}`}>Hlavní text/CTA</Label>
            <Input
              id="call_to_action"
              placeholder="Např. Koupit nyní, Zjistit více, Registruj se..."
              value={formData.call_to_action as string || ''}
              onChange={(e) => handleInputChange('call_to_action', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="color_scheme" className={`text-sm font-medium ${headingPrimary}`}>Barevné schéma</Label>
            <Input
              id="color_scheme"
              placeholder="Např. modrá a bílá, teplé barvy, neonové..."
              value={formData.color_scheme as string || ''}
              onChange={(e) => handleInputChange('color_scheme', e.target.value)}
              className="mt-2"
            />
          </div>
        </div>
      );

    case 'audio-transcription':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="audio_url" className={`text-sm font-medium ${headingPrimary}`}>
              Zvukový soubor/URL <span className="text-red-500">*</span>
            </Label>
            <Input
              id="audio_url"
              placeholder="URL nebo nahrajte soubor (MP3, WAV, M4A...)"
              value={formData.audio_url as string || ''}
              onChange={(e) => handleInputChange('audio_url', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="content_type" className={`text-sm font-medium ${headingPrimary}`}>Typ obsahu</Label>
            <Select value={formData.content_type as string || ''} onValueChange={(value) => handleInputChange('content_type', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Typ nahrávky" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="interview">Rozhovor</SelectItem>
                <SelectItem value="meeting">Schůzka</SelectItem>
                <SelectItem value="podcast">Podcast</SelectItem>
                <SelectItem value="lecture">Přednáška</SelectItem>
                <SelectItem value="phone_call">Telefonát</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="language" className={`text-sm font-medium ${headingPrimary}`}>Jazyk nahrávky</Label>
            <Select value={formData.language as string || ''} onValueChange={(value) => handleInputChange('language', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte jazyk" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cs">Čeština</SelectItem>
                <SelectItem value="en">Angličtina</SelectItem>
                <SelectItem value="sk">Slovenština</SelectItem>
                <SelectItem value="de">Němčina</SelectItem>
                <SelectItem value="auto">Automatická detekce</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className={`flex items-center space-x-3 p-4 ${highlightBlue} rounded-lg`}>
            <Switch
              id="include_timestamps"
              checked={formData.include_timestamps as boolean || false}
              onCheckedChange={(checked) => handleInputChange('include_timestamps', checked)}
            />
            <Label htmlFor="include_timestamps" className={`text-sm font-medium ${headingPrimary}`}>
              Zahrnout časové značky
            </Label>
          </div>
        </div>
      );

    case 'language-translation':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="source_text" className={`text-sm font-medium ${headingPrimary}`}>
              Text k překladu <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="source_text"
              placeholder="Vložte text, který chcete přeložit..."
              value={formData.source_text as string || ''}
              onChange={(e) => handleInputChange('source_text', e.target.value)}
              rows={6}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="source_language" className={`text-sm font-medium ${headingPrimary}`}>Zdrojový jazyk</Label>
            <Select value={formData.source_language as string || ''} onValueChange={(value) => handleInputChange('source_language', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Z jakého jazyka" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="auto">Automatická detekce</SelectItem>
                <SelectItem value="cs">Čeština</SelectItem>
                <SelectItem value="en">Angličtina</SelectItem>
                <SelectItem value="sk">Slovenština</SelectItem>
                <SelectItem value="de">Němčina</SelectItem>
                <SelectItem value="fr">Francouzština</SelectItem>
                <SelectItem value="es">Španělština</SelectItem>
                <SelectItem value="it">Italština</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="target_language" className={`text-sm font-medium ${headingPrimary}`}>
              Cílový jazyk <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.target_language as string || ''} onValueChange={(value) => handleInputChange('target_language', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Do jakého jazyka" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cs">Čeština</SelectItem>
                <SelectItem value="en">Angličtina</SelectItem>
                <SelectItem value="sk">Slovenština</SelectItem>
                <SelectItem value="de">Němčina</SelectItem>
                <SelectItem value="fr">Francouzština</SelectItem>
                <SelectItem value="es">Španělština</SelectItem>
                <SelectItem value="it">Italština</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="translation_style" className={`text-sm font-medium ${headingPrimary}`}>Styl překladu</Label>
            <Select value={formData.translation_style as string || ''} onValueChange={(value) => handleInputChange('translation_style', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte styl" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="formal">Formální</SelectItem>
                <SelectItem value="casual">Neformální</SelectItem>
                <SelectItem value="business">Obchodní</SelectItem>
                <SelectItem value="technical">Technický</SelectItem>
                <SelectItem value="creative">Kreativní</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'presentation-maker':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="presentation_topic" className={`text-sm font-medium ${headingPrimary}`}>
              Téma prezentace <span className="text-red-500">*</span>
            </Label>
            <Input
              id="presentation_topic"
              placeholder="Např. Marketing strategie 2024, Nový produkt..."
              value={formData.presentation_topic as string || ''}
              onChange={(e) => handleInputChange('presentation_topic', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="audience" className={`text-sm font-medium ${headingPrimary}`}>Publikum</Label>
            <Select value={formData.audience as string || ''} onValueChange={(value) => handleInputChange('audience', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Pro koho je prezentace" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="executives">Vedení společnosti</SelectItem>
                <SelectItem value="team">Tým/kolegové</SelectItem>
                <SelectItem value="clients">Klienti</SelectItem>
                <SelectItem value="investors">Investoři</SelectItem>
                <SelectItem value="students">Studenti</SelectItem>
                <SelectItem value="general">Široká veřejnost</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="duration" className={`text-sm font-medium ${headingPrimary}`}>Délka prezentace</Label>
            <Select value={formData.duration as string || ''} onValueChange={(value) => handleInputChange('duration', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jak dlouhá má být" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5 minut</SelectItem>
                <SelectItem value="10">10 minut</SelectItem>
                <SelectItem value="15">15 minut</SelectItem>
                <SelectItem value="30">30 minut</SelectItem>
                <SelectItem value="60">60 minut</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="key_points" className={`text-sm font-medium ${headingPrimary}`}>Klíčové body</Label>
            <Textarea
              id="key_points"
              placeholder="Hlavní body, které chcete prezentovat..."
              value={formData.key_points as string || ''}
              onChange={(e) => handleInputChange('key_points', e.target.value)}
              rows={4}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="presentation_style" className={`text-sm font-medium ${headingPrimary}`}>Styl prezentace</Label>
            <Select value={formData.presentation_style as string || ''} onValueChange={(value) => handleInputChange('presentation_style', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte styl" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="professional">Profesionální</SelectItem>
                <SelectItem value="creative">Kreativní</SelectItem>
                <SelectItem value="minimal">Minimalistický</SelectItem>
                <SelectItem value="dynamic">Dynamický</SelectItem>
                <SelectItem value="storytelling">Storytelling</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'logo-generator':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="company_name" className={`text-sm font-medium ${headingPrimary}`}>
              Název společnosti/značky <span className="text-red-500">*</span>
            </Label>
            <Input
              id="company_name"
              placeholder="Např. TechStart, Creative Studio..."
              value={formData.company_name as string || ''}
              onChange={(e) => handleInputChange('company_name', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="industry" className={`text-sm font-medium ${headingPrimary}`}>Odvětví</Label>
            <Select value={formData.industry as string || ''} onValueChange={(value) => handleInputChange('industry', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Oblast podnikání" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="technology">Technologie</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
                <SelectItem value="healthcare">Zdravotnictví</SelectItem>
                <SelectItem value="education">Vzdělávání</SelectItem>
                <SelectItem value="retail">Maloobchod</SelectItem>
                <SelectItem value="food">Stravování</SelectItem>
                <SelectItem value="creative">Kreativní služby</SelectItem>
                <SelectItem value="consulting">Poradenství</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="style_preference" className={`text-sm font-medium ${headingPrimary}`}>Preferovaný styl</Label>
            <Select value={formData.style_preference as string || ''} onValueChange={(value) => handleInputChange('style_preference', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte styl" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="modern">Moderní</SelectItem>
                <SelectItem value="classic">Klasický</SelectItem>
                <SelectItem value="minimal">Minimalistický</SelectItem>
                <SelectItem value="playful">Hravý</SelectItem>
                <SelectItem value="elegant">Elegantní</SelectItem>
                <SelectItem value="bold">Výrazný</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="color_preferences" className={`text-sm font-medium ${headingPrimary}`}>Barevné preference</Label>
            <Input
              id="color_preferences"
              placeholder="Např. modrá, zelená, teplé barvy, černobílé..."
              value={formData.color_preferences as string || ''}
              onChange={(e) => handleInputChange('color_preferences', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="logo_elements" className={`text-sm font-medium ${headingPrimary}`}>Požadované elementy</Label>
            <Textarea
              id="logo_elements"
              placeholder="Např. iniciály, ikona, symbol, specifické tvary..."
              value={formData.logo_elements as string || ''}
              onChange={(e) => handleInputChange('logo_elements', e.target.value)}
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