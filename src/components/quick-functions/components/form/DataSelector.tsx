import React from 'react';
import { Card, CardContent } from '../../../ui/card';
import { File, LinkIcon, Type, Check, Database } from 'lucide-react';
import { modalClasses, getStatusIconClass, commonThemeClasses } from '@/lib/theme-colors';
import { FileIcon } from '@/utils/fileIconHelpers';
import { formatFileSize } from '@/utils/dashboard-utils';
import { UserFile, UserUrl, UserText } from '../../types/panel-types';

interface DataSelectorProps {
  userFiles: UserFile[];
  userUrls: UserUrl[];
  userTexts: UserText[];
  selectedData: string[];
  setSelectedData: (fn: (prev: string[]) => string[]) => void;
}

/**
 * Data Selector component
 * Shows available files, URLs and texts for selection
 * Extracted from QuickFunctionSlidePanel.tsx for better modularity
 */
export const DataSelector: React.FC<DataSelectorProps> = ({
  userFiles,
  userUrls,
  userTexts,
  selectedData,
  setSelectedData
}) => {
  const handleToggleSelection = (dataType: string, id: string, content: string) => {
    const dataKey = `${dataType}:${id}`;
    setSelectedData(prev => {
      const isSelected = prev.some(item => item.startsWith(dataKey));
      if (isSelected) {
        return prev.filter(item => !item.startsWith(dataKey));
      } else {
        const dataEntry = `${dataKey}:${content.substring(0, 200)}...`;
        return [...prev, dataEntry];
      }
    });
  };

  return (
    <Card className={modalClasses.sidebarSection}>
      <CardContent className="p-4 space-y-4">
        {/* Files */}
        {userFiles.length > 0 && (
          <div>
            <h4 className={`${modalClasses.sectionTitle} text-sm mb-2 flex items-center gap-2`}>
              <File className={`h-4 w-4 ${getStatusIconClass('info')}`} />
              Soubory ({userFiles.length})
            </h4>
            <div className="space-y-1 max-h-32 overflow-y-auto">
              {userFiles.slice(0, 5).map((file) => {
                const dataKey = `file:${file.id}`;
                const isSelected = selectedData.some(item => item.startsWith(dataKey));
                return (
                  <div
                    key={file.id}
                    className={`flex items-center gap-2 p-2 rounded cursor-pointer transition-colors ${
                      isSelected ? modalClasses.sidebarItemSelected : modalClasses.sidebarItem
                    }`}
                    onClick={() => handleToggleSelection('file', file.id, file.name)}
                  >
                    <FileIcon fileType={file.type} size="md" variant="colored" />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium truncate">{file.name}</div>
                      <div className={`text-xs ${commonThemeClasses.textMuted}`}>{formatFileSize(file.size)}</div>
                    </div>
                    {isSelected && <Check className="h-4 w-4 text-primary" />}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* URLs */}
        {userUrls.length > 0 && (
          <div>
            <h4 className={`${modalClasses.sectionTitle} text-sm mb-2 flex items-center gap-2`}>
              <LinkIcon className={`h-4 w-4 ${getStatusIconClass('info')}`} />
              URL adresy ({userUrls.length})
            </h4>
            <div className="space-y-1 max-h-32 overflow-y-auto">
              {userUrls.slice(0, 5).map((url) => {
                const dataKey = `url:${url.id}`;
                const isSelected = selectedData.some(item => item.startsWith(dataKey));
                return (
                  <div
                    key={url.id}
                    className={`flex items-center gap-2 p-2 rounded cursor-pointer transition-colors ${
                      isSelected ? modalClasses.sidebarItemSelected : modalClasses.sidebarItem
                    }`}
                    onClick={() => handleToggleSelection('url', url.id, url.url)}
                  >
                    <LinkIcon className="h-4 w-4" />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium truncate">{url.title || url.url}</div>
                      <div className={`text-xs ${commonThemeClasses.textMuted} truncate`}>{url.url}</div>
                    </div>
                    {isSelected && <Check className="h-4 w-4 text-primary" />}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Texts */}
        {userTexts.length > 0 && (
          <div>
            <h4 className={`${modalClasses.sectionTitle} text-sm mb-2 flex items-center gap-2`}>
              <Type className={`h-4 w-4 ${getStatusIconClass('info')}`} />
              Texty ({userTexts.length})
            </h4>
            <div className="space-y-1 max-h-32 overflow-y-auto">
              {userTexts.slice(0, 5).map((text) => {
                const dataKey = `text:${text.id}`;
                const isSelected = selectedData.some(item => item.startsWith(dataKey));
                return (
                  <div
                    key={text.id}
                    className={`flex items-center gap-2 p-2 rounded cursor-pointer transition-colors ${
                      isSelected ? modalClasses.sidebarItemSelected : modalClasses.sidebarItem
                    }`}
                    onClick={() => handleToggleSelection('text', text.id, text.content)}
                  >
                    <Type className="h-4 w-4" />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium truncate">{text.title || 'Bez názvu'}</div>
                      <div className={`text-xs ${commonThemeClasses.textMuted} truncate`}>{text.content}</div>
                    </div>
                    {isSelected && <Check className="h-4 w-4 text-primary" />}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {userFiles.length === 0 && userUrls.length === 0 && userTexts.length === 0 && (
          <div className="text-center py-4">
            <Database className={`h-8 w-8 ${commonThemeClasses.textMuted} mx-auto mb-2`} />
            <p className={`text-sm ${commonThemeClasses.textMuted}`}>Zatím nemáte žádná data</p>
            <p className={`text-xs ${commonThemeClasses.textMuted}`}>Nahrajte soubory, URL nebo texty pro lepší výsledky</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};