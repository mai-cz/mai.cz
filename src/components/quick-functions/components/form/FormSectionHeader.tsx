import React from 'react';
import { modalClasses } from '@/lib/theme-colors';

interface FormSectionHeaderProps {
  stepNumber: number;
  title: string;
  description: string;
  children?: React.ReactNode;
}

/**
 * Form section header component with step number, title and description
 * Extracted from QuickFunctionSlidePanel.tsx for better modularity
 */
export const FormSectionHeader: React.FC<FormSectionHeaderProps> = ({
  stepNumber,
  title,
  description,
  children
}) => {
  return (
    <div className={modalClasses.section}>
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500 text-white text-sm font-semibold">
          {stepNumber}
        </div>
        <div>
          <h3 className={modalClasses.sectionTitle}>{title}</h3>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
      </div>
      {children && (
        <div className="space-y-6">
          {children}
        </div>
      )}
    </div>
  );
};