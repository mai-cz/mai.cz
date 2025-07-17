import React from "react";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Switch } from "../../ui/switch";
import { FormField, FormData } from "../types";

interface FormFieldRendererProps {
  field: FormField;
  value: string | boolean | File | FileList | File[] | number;
  onChange: (fieldId: string, value: string | boolean | File | FileList | File[] | number) => void;
}

export const FormFieldRenderer: React.FC<FormFieldRendererProps> = ({
  field,
  value,
  onChange
}) => {
  const renderField = () => {
    switch (field.type) {
      case 'text':
        return (
          <Input
            id={field.id}
            placeholder={field.placeholder}
            value={value as string || ''}
            onChange={(e) => onChange(field.id, e.target.value)}
            maxLength={field.maxLength}
          />
        );

      case 'textarea':
        return (
          <Textarea
            id={field.id}
            placeholder={field.placeholder}
            value={value as string || ''}
            onChange={(e) => onChange(field.id, e.target.value)}
            rows={field.rows || 3}
            maxLength={field.maxLength}
          />
        );

      case 'select':
        return (
          <Select 
            value={value as string || ''} 
            onValueChange={(newValue) => onChange(field.id, newValue)}
          >
            <SelectTrigger>
              <SelectValue placeholder={field.placeholder || `Vyberte ${field.label.toLowerCase()}`} />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );

      case 'switch':
        return (
          <div className="flex items-center space-x-2">
            <Switch
              id={field.id}
              checked={value as boolean || false}
              onCheckedChange={(checked) => onChange(field.id, checked)}
            />
            <Label htmlFor={field.id} className="text-sm font-medium cursor-pointer">
              {field.label}
            </Label>
          </div>
        );

      case 'file':
        return (
          <Input
            id={field.id}
            type="file"
            multiple={field.multiple}
            accept={field.accept || ".mp4,.avi,.mov,.wmv,.mp3,.wav,.m4a,.pdf,.doc,.docx,.txt"}
            onChange={(e) => {
              if (field.multiple) {
                // Pro multiple files - vratime pole souborů
                const files = Array.from(e.target.files || []);
                onChange(field.id, files.length > 0 ? files : '');
              } else {
                // Pro single file
                const file = e.target.files?.[0];
                if (file) {
                  onChange(field.id, file);
                }
              }
            }}
          />
        );

      case 'url':
        return (
          <Input
            id={field.id}
            type="url"
            placeholder={field.placeholder || 'https://...'}
            value={value as string || ''}
            onChange={(e) => onChange(field.id, e.target.value)}
          />
        );

      case 'number':
        return (
          <Input
            id={field.id}
            type="number"
            placeholder={field.placeholder}
            value={value as number || ''}
            onChange={(e) => onChange(field.id, parseInt(e.target.value) || 0)}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-2">
      {field.type !== 'switch' && (
        <Label htmlFor={field.id}>
          {field.label}
          {field.required && <span className="text-red-500 ml-1">*</span>}
        </Label>
      )}
      
      {renderField()}
      
      {field.description && (
        <p className="text-xs text-gray-600">{field.description}</p>
      )}
      
      {field.maxLength && field.type === 'textarea' && (
        <p className="text-xs text-gray-500 text-right">
          {(value as string)?.length || 0}/{field.maxLength}
        </p>
      )}
    </div>
  );
}; 