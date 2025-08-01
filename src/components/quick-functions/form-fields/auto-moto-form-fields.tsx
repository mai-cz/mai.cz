import React, { useState, useCallback } from 'react';
import { Input } from '../../ui/input';
import { Textarea } from '../../ui/textarea';
import { Label } from '../../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { Checkbox } from '../../ui/checkbox';
import { toast } from '../../ui/use-toast';
import { Upload, X, Image as ImageIcon, Sparkles, Car } from 'lucide-react';
import { validateImageLimits } from '../../../utils/imageUtils';

interface FormData {
  [key: string]: string | boolean | File | FileList | Record<string, boolean>;
}

interface AutoMotoFormFieldsProps {
  type: string;
  formData: FormData;
  handleInputChange: (field: string, value: string | boolean | File | FileList | Record<string, boolean>) => void;
}

export const AutoMotoFormFields: React.FC<AutoMotoFormFieldsProps> = ({
  type,
  formData,
  handleInputChange,
}) => {
  const [dragOver, setDragOver] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<File[]>([]);

  // Společné CSS třídy pro témata
  const commonThemeClasses = {
    headingPrimary: 'text-slate-900 dark:text-slate-100',
  };

  // Smart field pro detekci značky a modelu
  const detectVehicleInfo = useCallback((text: string) => {
    const suggestions = [];
    const lowerText = text.toLowerCase();
    
    // Detekce značek
    const brands = ['škoda', 'volkswagen', 'audi', 'bmw', 'mercedes', 'ford', 'opel', 'renault', 'peugeot', 'citroen', 'toyota', 'hyundai', 'kia', 'honda', 'mazda', 'nissan'];
    const detectedBrand = brands.find(brand => lowerText.includes(brand));
    
    if (detectedBrand) {
      suggestions.push(`Detekována značka: ${detectedBrand.charAt(0).toUpperCase() + detectedBrand.slice(1)}`);
    }

    // Detekce typu vozidla
    if (lowerText.includes('combi') || lowerText.includes('estate')) {
      suggestions.push('Typ: Kombi');
    } else if (lowerText.includes('suv') || lowerText.includes('4x4')) {
      suggestions.push('Typ: SUV');
    } else if (lowerText.includes('sedan')) {
      suggestions.push('Typ: Sedan');
    } else if (lowerText.includes('hatchback')) {
      suggestions.push('Typ: Hatchback');
    }

    return suggestions;
  }, []);

  // Handle image upload
  const handleImageUpload = useCallback((files: FileList | File[], fieldId = 'vehicleImages') => {
    const fileArray = Array.from(files);
    const allImages = [...uploadedImages, ...fileArray];
    
    // Validate image limits
    const validation = validateImageLimits(allImages);
    if (!validation.valid) {
      toast({
        title: "Příliš mnoho obrázků",
        description: validation.message,
        variant: "destructive",
      });
      return;
    }
    
    setUploadedImages(allImages);
    
    // Convert to FileList for form data
    const dataTransfer = new DataTransfer();
    allImages.forEach(file => dataTransfer.items.add(file));
    handleInputChange(fieldId, dataTransfer.files);
  }, [uploadedImages, handleInputChange]);

  // Handle drag and drop
  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith('image/'));
    if (files.length > 0) {
      handleImageUpload(files);
    }
  }, [handleImageUpload]);

  // Handle drag and drop for pricing estimation
  const onDropPricingEstimation = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith('image/'));
    if (files.length > 0) {
      handleImageUpload(files, 'productPhotos');
    }
  }, [handleImageUpload]);

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  }, []);

  // Remove image
  const removeImage = useCallback((index: number, fieldId = 'vehicleImages') => {
    const newImages = uploadedImages.filter((_, i) => i !== index);
    setUploadedImages(newImages);
    
    const dataTransfer = new DataTransfer();
    newImages.forEach(file => dataTransfer.items.add(file));
    handleInputChange(fieldId, dataTransfer.files);
  }, [uploadedImages, handleInputChange]);

  // Checkbox group component
  const CheckboxGroup: React.FC<{
    options: { label: string; value: string }[];
    value: Record<string, boolean>;
    onChange: (value: Record<string, boolean>) => void;
  }> = ({ options, value, onChange }) => {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {options.map((option) => (
          <div key={option.value} className="flex items-center space-x-2">
            <Checkbox
              id={option.value}
              checked={value[option.value] || false}
              onCheckedChange={(checked) => {
                onChange({
                  ...value,
                  [option.value]: checked as boolean
                });
              }}
            />
            <Label
              htmlFor={option.value}
              className="text-sm font-normal cursor-pointer"
            >
              {option.label}
            </Label>
          </div>
        ))}
      </div>
    );
  };

  switch (type) {
    case 'vehicle-listing':
      const vehicleBasicsValue = formData.vehicleBasics as string || '';
      const suggestions = detectVehicleInfo(vehicleBasicsValue);

      return (
        <div className="space-y-6">
          {/* Image Upload Section with Drag & Drop */}
          <div>
            <Label className={`text-sm font-medium ${commonThemeClasses.headingPrimary} flex items-center gap-2`}>
              <ImageIcon className="w-4 h-4" />
              Fotografie vozidla
            </Label>
            <div
              className={`mt-2 border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                dragOver 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border hover:border-primary/50'
              }`}
              onDrop={onDrop}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onClick={() => document.getElementById('vehicleImages')?.click()}
            >
              <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-2">
                Přetáhněte fotografie sem nebo klikněte pro výběr
              </p>
              <p className="text-xs text-muted-foreground/70">
                Více fotek = více zájemců! Max 30 fotek • Podporované: JPG, PNG, GIF • Max velikost: 10MB
              </p>
            </div>
            
            <Input
              id="vehicleImages"
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => {
                if (e.target.files && e.target.files.length > 0) {
                  handleImageUpload(e.target.files);
                }
              }}
              className="hidden"
            />

            {/* Image Thumbnails */}
            {uploadedImages.length > 0 && (
              <div className="grid grid-cols-3 md:grid-cols-5 gap-3 mt-4">
                {uploadedImages.map((file, index) => (
                  <div key={index} className="relative group">
                    <div className="aspect-square border border-border rounded-lg overflow-hidden bg-muted/30">
                      <img
                        src={URL.createObjectURL(file)}
                        alt={file.name}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Smart Vehicle Basics Field */}
          <div>
            <Label htmlFor="vehicleBasics" className={`text-sm font-medium ${commonThemeClasses.headingPrimary} flex items-center gap-2`}>
              <Car className="w-4 h-4" />
              Základní údaje o vozidle <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="vehicleBasics"
              placeholder="Škoda Octavia Combi 1.6 TDI, 2018, 120 000 km, diesel, manuální převodovka, metalíza stříbrná..."
              value={vehicleBasicsValue}
              onChange={(e) => handleInputChange('vehicleBasics', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Popište své vozidlo (značka, model, rok, kilometr, motor, převodovka, barva)
            </p>
            
            {/* Smart Suggestions */}
            {suggestions.length > 0 && (
              <div className="mt-2 p-3 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-700 dark:text-blue-300">AI detekce:</span>
                </div>
                <ul className="text-sm text-blue-600 dark:text-blue-400 space-y-1">
                  {suggestions.map((suggestion, index) => (
                    <li key={index}>• {suggestion}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Price Field */}
          <div>
            <Label htmlFor="price" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Cena <span className="text-red-500">*</span>
            </Label>
            <Input
              id="price"
              placeholder="350 000 Kč"
              value={formData.price as string || ''}
              onChange={(e) => handleInputChange('price', e.target.value)}
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-1">Vaše představa o ceně</p>
          </div>

          {/* Vehicle Condition */}
          <div>
            <Label htmlFor="vehicleCondition" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Stav vozidla <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.vehicleCondition as string || ''} onValueChange={(value) => handleInputChange('vehicleCondition', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte stav vozidla" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nove">🌟 Nové (nejeté)</SelectItem>
                <SelectItem value="jako_nove">✨ Jako nové (excelentní stav)</SelectItem>
                <SelectItem value="velmi_dobre">👌 Velmi dobré (bez vad)</SelectItem>
                <SelectItem value="dobre">✅ Dobré (obvyklé opotřebení)</SelectItem>
                <SelectItem value="prumerne">⚠️ Průměrné (drobné vady)</SelectItem>
                <SelectItem value="k_oprave">🔧 Vyžaduje opravu</SelectItem>
                <SelectItem value="na_dily">🔩 Na náhradní díly</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Vehicle Highlights */}
          <div>
            <Label htmlFor="vehicleHighlights" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Hlavní výhody a výbava
            </Label>
            <Textarea
              id="vehicleHighlights"
              placeholder="Klimatizace, navigace, vyhřívané sedačky, parkovací senzory, nové pneumatiky, servisní kniha..."
              value={formData.vehicleHighlights as string || ''}
              onChange={(e) => handleInputChange('vehicleHighlights', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Co je na vašem vozidle nejlepší? Co láká kupce?
            </p>
          </div>

          {/* Selling Reason */}
          <div>
            <Label htmlFor="sellingReason" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Důvod prodeje
            </Label>
            <Select value={formData.sellingReason as string || ''} onValueChange={(value) => handleInputChange('sellingReason', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Proč vozidlo prodáváte?" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="vymena">🚗 Kupuji si jiné auto</SelectItem>
                <SelectItem value="nepotrebuji">🏠 Stěhování/nepotřebuji</SelectItem>
                <SelectItem value="firemni">🏢 Firemní vozidlo (leasing končí)</SelectItem>
                <SelectItem value="stehovani">✈️ Stěhování do zahraničí</SelectItem>
                <SelectItem value="financni">💰 Potřebuji peníze</SelectItem>
                <SelectItem value="senior">👴 Přestávám řídit</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Target Platforms */}
          <div>
            <Label className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Kde chcete inzerát použít
            </Label>
            <p className="text-xs text-muted-foreground mt-1 mb-3">
              Vybereme nejvhodnější styl pro každou platformu
            </p>
            <CheckboxGroup
              options={[
                { label: '🚗 Sauto.cz - největší autobazar', value: 'sauto' },
                { label: '🏆 TipCars.cz - prémiové vozy', value: 'tipcars' },
                { label: '📱 Facebook Marketplace', value: 'facebook' },
                { label: '🔍 Bazoš.cz', value: 'bazos' },
                { label: '🛒 Auto.cz', value: 'auto_cz' },
                { label: '📸 Instagram', value: 'instagram' }
              ]}
              value={formData.targetPlatforms as Record<string, boolean> || {}}
              onChange={(value) => handleInputChange('targetPlatforms', value)}
            />
          </div>

          {/* Urgency */}
          <div>
            <Label htmlFor="urgency" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Rychlost prodeje
            </Label>
            <Select value={formData.urgency as string || ''} onValueChange={(value) => handleInputChange('urgency', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jak rychle chcete prodat?" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rychly">⏰ Rychlý prodej (do týdne)</SelectItem>
                <SelectItem value="standard">📅 Standardní (do měsíce)</SelectItem>
                <SelectItem value="bez_specha">💎 Čekám na dobrou nabídku</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'pricing-estimation':
      return (
        <div className="space-y-6">
          {/* Analysis Method */}
          <div>
            <Label className={`text-sm font-medium ${commonThemeClasses.headingPrimary} flex items-center gap-2`}>
              <Sparkles className="w-4 h-4" />
              Jak chcete analyzovat? <span className="text-red-500">*</span>
            </Label>
            <Select 
              value={formData.analysisMethod as string || ''} 
              onValueChange={(value) => handleInputChange('analysisMethod', value)}
            >
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte způsob analýzy" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="photos">📸 Nahrát fotografie</SelectItem>
                <SelectItem value="url">🔗 Zadat URL inzerátu</SelectItem>
                <SelectItem value="description">✍️ Popsat slovně</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Photo Upload Section - conditionally shown */}
          {(formData.analysisMethod === 'photos' || !formData.analysisMethod) && (
            <div>
              <Label className={`text-sm font-medium ${commonThemeClasses.headingPrimary} flex items-center gap-2`}>
                <ImageIcon className="w-4 h-4" />
                Fotografie vozidla/produktu
              </Label>
              <div
                className={`mt-2 border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                  dragOver 
                    ? 'border-primary bg-primary/5' 
                    : 'border-border hover:border-primary/50'
                }`}
                onDrop={onDropPricingEstimation}
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onClick={() => document.getElementById('productPhotos')?.click()}
              >
                <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground mb-2">
                  Přetáhněte fotografie sem nebo klikněte pro výběr
                </p>
                <p className="text-xs text-muted-foreground/70">
                  AI analyzuje stav, značku, model a odhadne cenu z fotografií
                </p>
                <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">
                  📏 Max 30 obrázků, max 10MB na obrázek
                </p>
              </div>
              
              <Input
                id="productPhotos"
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    handleImageUpload(e.target.files, 'productPhotos');
                  }
                }}
                className="hidden"
              />

              {/* Image Thumbnails */}
              {uploadedImages.length > 0 && (
                <div className="grid grid-cols-3 md:grid-cols-4 gap-2 mt-3">
                  {uploadedImages.map((image, index) => (
                    <div key={index} className="relative group">
                      <div className="aspect-square rounded-lg overflow-hidden border border-border">
                        <img 
                          src={URL.createObjectURL(image)} 
                          alt={`Upload ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeImage(index, 'productPhotos');
                        }}
                        className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* URL Input - conditionally shown */}
          {formData.analysisMethod === 'url' && (
            <div>
              <Label htmlFor="adUrl" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                URL inzerátu <span className="text-red-500">*</span>
              </Label>
              <Input
                id="adUrl"
                type="url"
                placeholder="https://www.sauto.cz/inzerat/..."
                value={formData.adUrl as string || ''}
                onChange={(e) => handleInputChange('adUrl', e.target.value)}
                className="mt-2"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Vložte odkaz na inzerát ze Sauto, Tipcars, AAA Auto, atd.
              </p>
            </div>
          )}

          {/* Description Input - conditionally shown */}
          {formData.analysisMethod === 'description' && (
            <div>
              <Label htmlFor="vehicleInfo" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Rychlý popis vozidla <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="vehicleInfo"
                placeholder="Škoda Octavia 2019, 80000 km, dobrý stav, 1.6 TDI"
                value={formData.vehicleInfo as string || ''}
                onChange={(e) => handleInputChange('vehicleInfo', e.target.value)}
                rows={3}
                className="mt-2 resize-none"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Stručně popište co chcete ohodnotit (značka, model, rok, km, stav)
              </p>
            </div>
          )}

          {/* Analysis Goal */}
          <div>
            <Label className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Účel analýzy <span className="text-red-500">*</span>
            </Label>
            <Select 
              value={formData.analysisGoal as string || ''} 
              onValueChange={(value) => handleInputChange('analysisGoal', value)}
            >
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Proč potřebujete odhad?" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="koupit">💰 Chci koupit - mám se rozhodnout?</SelectItem>
                <SelectItem value="prodat">🏷️ Chci prodat - za kolik?</SelectItem>
                <SelectItem value="trh">📊 Chci znát tržní hodnotu</SelectItem>
                <SelectItem value="vymena">🔄 Zvažuji výměnu</SelectItem>
                <SelectItem value="posouzeni">🔍 Obecné posouzení</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Budget Range */}
          <div>
            <Label htmlFor="budgetRange" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Váš rozpočet/očekávání (volitelné)
            </Label>
            <Input
              id="budgetRange"
              placeholder="300-500 tisíc Kč"
              value={formData.budgetRange as string || ''}
              onChange={(e) => handleInputChange('budgetRange', e.target.value)}
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Pomůže AI lépe zacílit doporučení
            </p>
          </div>
        </div>
      );

    case 'technical-description':
      return (
        <div className="space-y-6">
          {/* Analysis Method */}
          <div>
            <Label className={`text-sm font-medium ${commonThemeClasses.headingPrimary} flex items-center gap-2`}>
              <Sparkles className="w-4 h-4" />
              Jak chcete analyzovat? <span className="text-red-500">*</span>
            </Label>
            <Select 
              value={formData.analysisMethod as string || ''} 
              onValueChange={(value) => handleInputChange('analysisMethod', value)}
            >
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vyberte způsob analýzy" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="photos">📸 Nahrát fotografie</SelectItem>
                <SelectItem value="url">🔗 Zadat URL odkaz</SelectItem>
                <SelectItem value="description">✍️ Krátký popis</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Photo Upload Section - conditionally shown */}
          {(formData.analysisMethod === 'photos' || !formData.analysisMethod) && (
            <div>
              <Label className={`text-sm font-medium ${commonThemeClasses.headingPrimary} flex items-center gap-2`}>
                <ImageIcon className="w-4 h-4" />
                Fotografie vozidla/součástky
              </Label>
              <div
                className={`mt-2 border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                  dragOver 
                    ? 'border-primary bg-primary/5' 
                    : 'border-border hover:border-primary/50'
                }`}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onClick={() => document.getElementById('techPhotos')?.click()}
              >
                <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground mb-2">
                  Přetáhněte fotografie sem nebo klikněte pro výběr
                </p>
                <p className="text-xs text-muted-foreground/70">
                  AI vytvoří detailní technický popis z fotografií • Max 30 fotek • Max velikost: 10MB
                </p>
              </div>
              
              <Input
                id="techPhotos"
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    handleImageUpload(e.target.files);
                  }
                }}
                className="hidden"
              />

              {/* Image Thumbnails */}
              {uploadedImages.length > 0 && (
                <div className="grid grid-cols-3 md:grid-cols-4 gap-2 mt-3">
                  {uploadedImages.map((image, index) => (
                    <div key={index} className="relative group">
                      <div className="aspect-square rounded-lg overflow-hidden border border-border">
                        <img 
                          src={URL.createObjectURL(image)} 
                          alt={`Upload ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeImage(index);
                        }}
                        className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* URL Input - conditionally shown */}
          {formData.analysisMethod === 'url' && (
            <div>
              <Label htmlFor="vehicleUrl" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                URL odkaz na inzerát/foto <span className="text-red-500">*</span>
              </Label>
              <Input
                id="vehicleUrl"
                type="url"
                placeholder="https://www.sauto.cz/inzerat/... nebo přímý odkaz na foto"
                value={formData.vehicleUrl as string || ''}
                onChange={(e) => handleInputChange('vehicleUrl', e.target.value)}
                className="mt-2"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Odkaz na inzerát, katalog nebo fotografie vozidla
              </p>
            </div>
          )}

          {/* Description Input - conditionally shown */}
          {formData.analysisMethod === 'description' && (
            <div>
              <Label htmlFor="vehicleDescription" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Stručný popis vozidla/součástky <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="vehicleDescription"
                placeholder="BMW 320d xDrive, 2020, 2.0 diesel, automat, 4x4"
                value={formData.vehicleDescription as string || ''}
                onChange={(e) => handleInputChange('vehicleDescription', e.target.value)}
                rows={3}
                className="mt-2 resize-none"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Základní údaje - značka, model, rok, motor, převodovka
              </p>
            </div>
          )}

          {/* Technical Purpose */}
          <div>
            <Label className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Účel technického popisu <span className="text-red-500">*</span>
            </Label>
            <Select 
              value={formData.technicalPurpose as string || ''} 
              onValueChange={(value) => handleInputChange('technicalPurpose', value)}
            >
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="K čemu budete popis používat" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pojistovna">🏛️ Pro pojišťovnu</SelectItem>
                <SelectItem value="expertni_posudek">🔍 Expertní posudek</SelectItem>
                <SelectItem value="kompletni_spec">📋 Kompletní specifikace</SelectItem>
                <SelectItem value="soud">⚖️ Pro soud/znalce</SelectItem>
                <SelectItem value="drazba">💰 Pro dražbu/aukci</SelectItem>
                <SelectItem value="servis">🔧 Pro servis/opravu</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'buyer-inquiry-response':
      return (
        <div className="space-y-6">
          {/* Buyer Question */}
          <div>
            <Label htmlFor="buyerQuestion" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Zkopírujte dotaz zájemce <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="buyerQuestion"
              placeholder="Ahoj, má to auto kompletní servisní historii? Kdy můžu přijet na prohlídku? Jde cena?"
              value={formData.buyerQuestion as string || ''}
              onChange={(e) => handleInputChange('buyerQuestion', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Jen zkopírujte celý dotaz zájemce - AI automaticky rozpozná o co jde
            </p>
          </div>

          {/* Vehicle Basics */}
          <div>
            <Label htmlFor="vehicleBasics" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Rychlé info o vozidle <span className="text-red-500">*</span>
            </Label>
            <Input
              id="vehicleBasics"
              placeholder="BMW 320d, 2019, 80 000 km, 450 000 Kč"
              value={formData.vehicleBasics as string || ''}
              onChange={(e) => handleInputChange('vehicleBasics', e.target.value)}
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Stačí základní údaje: značka, model, rok, km, cena
            </p>
          </div>

          {/* Response Style */}
          <div>
            <Label className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Styl odpovědi <span className="text-red-500">*</span>
            </Label>
            <Select 
              value={formData.responseStyle as string || ''} 
              onValueChange={(value) => handleInputChange('responseStyle', value)}
            >
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jak chcete odpovídat" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pratelsky">🤝 Přátelský a vstřícný</SelectItem>
                <SelectItem value="profesionalni">💼 Profesionální obchodní</SelectItem>
                <SelectItem value="strucny">⚡ Rychlý a stručný</SelectItem>
                <SelectItem value="odborny">🔧 Odborný technický</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Additional Info */}
          <div>
            <Label htmlFor="additionalInfo" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Doplňující informace (volitelné)
            </Label>
            <Textarea
              id="additionalInfo"
              placeholder="Kompletní servis, garáž, nekuřák, k dispozici ihned, Praha 5..."
              value={formData.additionalInfo as string || ''}
              onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Jakékoli další informace, které chcete do odpovědi zahrnout
            </p>
          </div>
        </div>
      );
    
    default:
      return null;
  }
}; 