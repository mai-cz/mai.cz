import React from 'react';
import { Input } from '../../../ui/input';
import { Textarea } from '../../../ui/textarea';
import { Label } from '../../../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../ui/select';

interface FormData {
  [key: string]: string | boolean | File;
}

interface EmailFormFieldsProps {
  formData: FormData;
  handleInputChange: (field: string, value: string | boolean | File) => void;
}

/**
 * Email form fields component
 * Extracted from ai-tools-form-fields.tsx for better modularity
 */
export const EmailFormFields: React.FC<EmailFormFieldsProps> = ({
  formData,
  handleInputChange
}) => {
  const headingPrimary = 'text-slate-900 dark:text-slate-100';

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
        <Label htmlFor="response_tone" className={`text-sm font-medium ${headingPrimary}`}>
          Ton odpovědi
        </Label>
        <Select 
          value={formData.response_tone as string || ''} 
          onValueChange={(value) => handleInputChange('response_tone', value)}
        >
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
        <Label htmlFor="key_points" className={`text-sm font-medium ${headingPrimary}`}>
          Klíčové body k zmínění
        </Label>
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
};