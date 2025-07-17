import React from 'react';
import { EshoparFormFields } from './eshopar-form-fields';
import { BazaristFormFields } from './bazarist-form-fields';
import { MarketakFormFields } from './marketak-form-fields';
import { RealitakFormFields } from './realitak-form-fields';
import { AutoMotoFormFields } from './auto-moto-form-fields';
import { FreelancerFormFields } from './freelancer-form-fields';
import { StudentFormFields } from './student-form-fields';
import { PodnikatelFormFields } from './podnikatel-form-fields';
import { AiToolsFormFields } from './ai-tools-form-fields';

interface CustomFormData {
  [key: string]: string | boolean | File | FileList | Record<string, boolean>;
}

interface FormFieldRendererProps {
  type: string;
  formData: CustomFormData;
  handleInputChange: (field: string, value: string | boolean | File | FileList | Record<string, boolean>) => void;
}

// Mapování typů funkcí na kategorie
const getCategoryByType = (type: string): string => {
  // Eshopaře
  if (['audit-eshop', 'analyza-produktu', 'ai-chatbot', 'eshop-newsletter', 'faq-generator', 'product-reviews-response', 'return-exchange-email', 'cross-sell-recommendations'].includes(type)) {
    return 'eshopar';
  }
  
  // Bazaristi
  if (['bazos-sbazar-ad', 'facebook-marketplace', 'pricing-negotiation', 'photo-description-guide', 'buyer-inquiry-responses'].includes(type)) {
    return 'bazarist';
  }
  
  // Markeťáci
  if (['facebook-instagram-ads', 'google-ads-copy', 'email-marketing-campaign', 'influencer-outreach', 'brand-messaging'].includes(type)) {
    return 'marketak';
  }
  
  // Realiťáci
  if (['property-listing', 'property-presentation', 'client-communication', 'market-analysis', 'email-follow-up'].includes(type)) {
    return 'realitak';
  }
  
  // Auto-moto
  if (['vehicle-listing', 'technical-description', 'pricing-estimation', 'buyer-inquiry-response', 'service-communication'].includes(type)) {
    return 'auto-moto';
  }
  
  // Freelanceři
  if (['project-proposal', 'freelancer-communication', 'time-estimation', 'invoicing-communication', 'portfolio-presentation'].includes(type)) {
    return 'freelancer';
  }
  
  // Studenti
  if (['video-transcription', 'text-summary-notes', 'essay-academic-paper', 'academic-presentation', 'study-plan'].includes(type)) {
    return 'student';
  }
  
  // Podnikatelé
  if (['business-plany', 'investor-pitche', 'financni-analyzy', 'marketing-strategie', 'team-komunikace'].includes(type)) {
    return 'podnikatel';
  }
  
  // AI & Kreativní nástroje
  if (['email', 'linkedin-post', 'facebook', 'instagram', 'sms-message', 'newsletter', 'product', 'ads', 'blog', 'youtube', 'tiktok', 'content-ideas', 'ad-image-generator', 'audio-transcription', 'language-translation', 'presentation-maker', 'logo-generator'].includes(type)) {
    return 'ai-tools';
  }
  
  // Univerzální funkce (nemají specifickou kategorii)
  return 'universal';
};

// Validační funkce pro modularizované kategorie
export const validateFormFieldsByType = (type: string, formData: CustomFormData): boolean => {
  const category = getCategoryByType(type);
  
  switch (category) {
    case 'eshopar':
      switch (type) {
        case 'audit-eshop':
          return !!(formData.shop_url && formData.shop_category && formData.business_size);
        case 'analyza-produktu':
          const hasInput = formData.product_input_type && (
            (formData.product_input_type === 'url' && formData.product_url) ||
            (formData.product_input_type === 'image' && formData.product_image) ||
            (formData.product_input_type === 'description' && formData.product_description)
          );
          return !!(hasInput && formData.analysis_purpose);
        case 'ai-chatbot':
          return true; // Jen placeholder funkce, nepotřebuje validaci
        case 'eshop-newsletter':
          return !!(formData.newsletter_type && formData.target_audience && formData.products_to_feature);
        case 'faq-generator':
          return !!(formData.product_category && formData.business_type && formData.shipping_info && formData.payment_methods);
        case 'product-reviews-response':
          return !!(formData.review_text && formData.review_rating && formData.response_tone);
        case 'return-exchange-email':
          return !!(formData.request_type && formData.customer_message);
        case 'cross-sell-recommendations':
          return !!(formData.main_product && formData.product_category && formData.target_customer);
        default:
          return false;
      }
      
    case 'bazarist':
      switch (type) {
        case 'bazos-sbazar-ad':
          return !!formData.item_name;
        case 'facebook-marketplace':
          return !!formData.item_title;
        case 'pricing-negotiation':
          return !!formData.item_type;
        case 'photo-description-guide':
          return !!formData.item_type;
        case 'buyer-inquiry-responses':
          return !!formData.inquiry_type;
        default:
          return false;
      }
      
    case 'marketak':
      switch (type) {
        case 'facebook-instagram-ads':
          return !!(formData.campaign_goal && formData.target_audience && formData.product_service);
        case 'google-ads-copy':
          return !!(formData.keyword && formData.product_service && formData.target_audience);
        case 'email-marketing-campaign':
          return !!(formData.campaign_type && formData.target_audience && formData.main_message);
        case 'influencer-outreach':
          return !!(formData.outreach_type && formData.brand_name && formData.collaboration_type);
        case 'brand-messaging':
          return !!(formData.messaging_type && formData.brand_name && formData.target_audience);
        default:
          return false;
      }
      
    case 'realitak':
      switch (type) {
        case 'property-listing':
          return !!(formData.propertyType && formData.transactionType && formData.location && formData.price && formData.size && formData.propertyDetails && formData.highlights && formData.targetAudience);
        case 'email-follow-up':
          return !!(formData.followUpType && formData.clientStage && formData.propertyInfo);
        case 'market-analysis':
          return !!(formData.analysisType && formData.propertyType && formData.location && formData.timeFrame && formData.purposeOfAnalysis);
        case 'client-communication':
          return !!(formData.communicationType && formData.clientType && formData.propertyDetails);
        case 'property-presentation':
          return !!(formData.propertyType && formData.presentationType && formData.propertyAddress && formData.keyFeatures && formData.uniqueSellingPoints && formData.targetAudience);
        default:
          return false;
      }
      
    case 'auto-moto':
      switch (type) {
        case 'vehicle-listing':
          return !!(formData.vehicleBasics && formData.price && formData.vehicleCondition);
        case 'technical-description':
          return !!(formData.descriptionType && formData.vehicleData && formData.targetAudience);
        case 'pricing-estimation':
          return !!(formData.analysisMethod && formData.analysisGoal && (
            (formData.analysisMethod === 'url' && formData.adUrl) ||
            (formData.analysisMethod === 'description' && formData.vehicleInfo) ||
            (formData.analysisMethod === 'photos')
          ));
        case 'buyer-inquiry-response':
          return !!(formData.inquiryType && formData.vehicleInfo && formData.buyerType);
        case 'service-communication':
          return !!(formData.communicationType && formData.vehicleInfo && formData.serviceDetails);
        default:
          return false;
      }
      
    case 'freelancer':
      switch (type) {
        case 'project-proposal':
          return !!(formData.proposalType && formData.clientInfo && formData.projectDescription && formData.projectScope && formData.timeline && formData.pricing);
        case 'freelancer-communication':
          return !!(formData.communicationType && formData.projectStage && formData.projectDetails);
        case 'time-estimation':
          return !!(formData.projectType && formData.projectComplexity && formData.projectScope && formData.experienceLevel && formData.deadlineConstraints);
        case 'invoicing-communication':
          return !!(formData.invoiceType && formData.invoiceDetails && formData.serviceDescription && formData.paymentTerms);
        case 'portfolio-presentation':
          return !!(formData.presentationType && formData.expertise && formData.experience && formData.keyProjects && formData.targetClients && formData.uniqueValue);
        default:
          return false;
      }
      
    case 'student':
      switch (type) {
        case 'video-transcription':
          return !!formData.video_url;
        case 'text-summary-notes':
          return !!(formData.summaryType && formData.sourceText && formData.subject && formData.academicLevel && formData.studyPurpose && formData.detailLevel);
        case 'essay-academic-paper':
          return !!(formData.workType && formData.subject && formData.academicLevel && formData.topic && formData.requirements && formData.workPart);
        case 'academic-presentation':
          return !!(formData.presentationType && formData.subject && formData.topic && formData.duration && formData.audience && formData.presentationStyle);
        case 'study-plan':
          return !!(formData.planType && formData.timeFrame && formData.subjects && formData.currentLevel && formData.goals && formData.availableTime && formData.studyStyle);
        default:
          return false;
      }
      
    case 'podnikatel':
      switch (type) {
        case 'business-plany':
          return !!(formData.typ_planu && formData.odvětví && formData.název_projektu && formData.popis_projektu && formData.cílová_skupina && formData.časový_horizont);
        case 'investor-pitche':
          return !!(formData.typ_pitche && formData.fáze_startupu && formData.název_startupu && formData.problém_řešení && formData.fundraising_cíl && formData.typ_investora);
        case 'financni-analyzy':
          return !!(formData.typ_analyzy && formData.účel_analýzy && formData.název_firmy && formData.odvětví && formData.velikost_firmy && formData.časové_období);
        case 'marketing-strategie':
          return !!(formData.typ_strategie && formData.fáze_business && formData.název_produktu && formData.popis_produktu && formData.cílová_skupina && formData.rozpočet && formData.časový_rámec);
        case 'team-komunikace':
          return !!(formData.typ_komunikace && formData.velikost_týmu && formData.typ_týmu && formData.kontext_situace && formData.cíle_komunikace && formData.urgentnost && formData.komunikační_styl);
        default:
          return false;
      }
      
    case 'ai-tools':
      switch (type) {
        case 'email':
          return !!formData.original_email;
        case 'linkedin-post':
        case 'facebook':
        case 'instagram':
        case 'newsletter':
        case 'blog':
          return !!formData.topic;
        case 'sms-message':
          return !!formData.message_purpose;
        case 'product':
          return !!formData.product_name;
        case 'ads':
          return !!formData.campaign_goal;
        case 'youtube':
          return !!formData.video_topic;
        case 'tiktok':
          return !!formData.video_concept;
        case 'content-ideas':
          return !!formData.industry;
        case 'ad-image-generator':
          return !!formData.product_name;
        case 'audio-transcription':
          return !!formData.audio_url;
        case 'language-translation':
          return !!(formData.source_text && formData.target_language);
        case 'presentation-maker':
          return !!formData.presentation_topic;
        case 'logo-generator':
          return !!formData.company_name;
        default:
          return false;
      }
      
    case 'universal':
      // Pro univerzální funkce zatím vrátíme false
      return false;
      
    default:
      return false;
  }
};

export const renderFormFieldsByType = (type: string, formData: CustomFormData, handleInputChange: (field: string, value: string | boolean | File | FileList | Record<string, boolean>) => void): React.ReactNode => {
  const category = getCategoryByType(type);
  
  switch (category) {
    case 'eshopar':
      return (
        <EshoparFormFields 
          type={type}
          formData={formData}
          handleInputChange={handleInputChange}
        />
      );
      
    case 'bazarist':
      return (
        <BazaristFormFields 
          type={type}
          formData={formData}
          handleInputChange={handleInputChange}
        />
      );
      
    case 'marketak':
      return (
        <MarketakFormFields 
          type={type}
          formData={formData}
          handleInputChange={handleInputChange}
        />
      );
      
    case 'realitak':
      return (
        <RealitakFormFields 
          type={type}
          formData={formData}
          handleInputChange={handleInputChange}
        />
      );
      
    case 'auto-moto':
      return (
        <AutoMotoFormFields 
          type={type}
          formData={formData}
          handleInputChange={handleInputChange}
        />
      );
      
    case 'freelancer':
      return (
        <FreelancerFormFields 
          type={type}
          formData={formData}
          handleInputChange={handleInputChange}
        />
      );
      
    case 'student':
      return (
        <StudentFormFields 
          type={type}
          formData={formData}
          handleInputChange={handleInputChange}
        />
      );
      
    case 'podnikatel':
      return (
        <PodnikatelFormFields 
          type={type}
          formData={formData}
          handleInputChange={handleInputChange}
        />
      );
      
    case 'ai-tools':
      return (
        <AiToolsFormFields 
          type={type}
          formData={formData}
          handleInputChange={handleInputChange}
        />
      );
      
    case 'universal':
      // Zatím vrátíme null, dokud nevytvoříme komponentu pro univerzální funkce
      return null;
      
    default:
      return null;
  }
}; 