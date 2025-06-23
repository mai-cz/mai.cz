import React, { useState } from "react";
import { supabase } from "@/lib/supabase";
import { UploadedFile, UserUrl, UserText } from "@/types/dashboard";

interface UseUserDataParams {
  user: any;
  toast: any;
  errorHandler: any;
  logActivity: (activityType: string, title: string, description?: string, metadata?: any) => Promise<void>;
}

// **OPTIMALIZACE**: Konstanty pro performance
const PERFORMANCE_LIMITS = {
  FILES_INITIAL: 20,      // Sníženo z 50
  URLS_INITIAL: 15,       // Sníženo z 30  
  TEXTS_INITIAL: 15,      // Sníženo z 30
  FILES_PAGE: 10,         // Pro lazy loading
  URLS_PAGE: 10,          // Pro lazy loading
  TEXTS_PAGE: 10          // Pro lazy loading
};

export const useUserData = ({ user, toast, errorHandler, logActivity }: UseUserDataParams) => {
  // State for data collections
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [userUrls, setUserUrls] = useState<UserUrl[]>([]);
  const [userTexts, setUserTexts] = useState<UserText[]>([]);
  
  // **OPTIMALIZACE**: Pagination states
  const [filesPage, setFilesPage] = useState(0);
  const [urlsPage, setUrlsPage] = useState(0);
  const [textsPage, setTextsPage] = useState(0);
  const [hasMoreFiles, setHasMoreFiles] = useState(true);
  const [hasMoreUrls, setHasMoreUrls] = useState(true);
  const [hasMoreTexts, setHasMoreTexts] = useState(true);
  
  // State for inputs
  const [urlInput, setUrlInput] = useState("");
  const [textInput, setTextInput] = useState("");
  
  // State for upload progress
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  
  // State for loading indicators
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);
  const [isLoadingUrls, setIsLoadingUrls] = useState(false);
  const [isLoadingTexts, setIsLoadingTexts] = useState(false);
  const [isSavingUrl, setIsSavingUrl] = useState(false);
  const [isSavingText, setIsSavingText] = useState(false);

  // **OPTIMALIZACE**: Optimalizované načítání souborů s menším limitem
  const loadUserFiles = async (userId: string, page: number = 0, append: boolean = false): Promise<void> => {
    setIsLoadingFiles(true);
    try {
      const limit = page === 0 ? PERFORMANCE_LIMITS.FILES_INITIAL : PERFORMANCE_LIMITS.FILES_PAGE;
      const offset = page === 0 ? 0 : PERFORMANCE_LIMITS.FILES_INITIAL + (page - 1) * PERFORMANCE_LIMITS.FILES_PAGE;

      // **OPTIMALIZACE**: Menší limit pro rychlejší načítání
      const { data: files, error } = await supabase.storage
        .from('user-files')
        .list(userId, {
          limit: limit,
          offset: offset,
          sortBy: { column: 'created_at', order: 'desc' }
        });

      if (error) {
        console.error('Error loading files:', error);
        return;
      }

      // Convert to our UploadedFile format
      const formattedFiles: UploadedFile[] = files?.map(file => ({
        id: file.id || '',
        name: file.name,
        path: `${userId}/${file.name}`,
        size: file.metadata?.size || 0,
        type: file.metadata?.mimetype || '',
        created_at: file.created_at || '',
      })) || [];

      if (append) {
        setUploadedFiles(prev => [...prev, ...formattedFiles]);
      } else {
        setUploadedFiles(formattedFiles);
      }

      // **OPTIMALIZACE**: Track pagination
      setHasMoreFiles(formattedFiles.length === limit);
      if (append) {
        setFilesPage(page);
      }
    } catch (error) {
      console.error('Error loading user files:', error);
    } finally {
      setIsLoadingFiles(false);
    }
  };

  // **OPTIMALIZACE**: Optimalizované načítání URLs s menším limitem
  const loadUserUrls = async (userId: string, page: number = 0, append: boolean = false): Promise<void> => {
    setIsLoadingUrls(true);
    try {
      const limit = page === 0 ? PERFORMANCE_LIMITS.URLS_INITIAL : PERFORMANCE_LIMITS.URLS_PAGE;
      const offset = page === 0 ? 0 : PERFORMANCE_LIMITS.URLS_INITIAL + (page - 1) * PERFORMANCE_LIMITS.URLS_PAGE;

      const { data, error } = await supabase
        .from('user_urls')
        .select('id, url, title, description, status, created_at')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .range(offset, offset + limit - 1);

      if (error) {
        console.error('Error loading user URLs:', error);
        return;
      }

      if (append) {
        setUserUrls(prev => [...prev, ...(data || [])]);
      } else {
        setUserUrls(data || []);
      }

      // **OPTIMALIZACE**: Track pagination
      setHasMoreUrls((data || []).length === limit);
      if (append) {
        setUrlsPage(page);
      }
    } catch (error) {
      console.error('Error loading user URLs:', error);
    } finally {
      setIsLoadingUrls(false);
    }
  };

  // **OPTIMALIZACE**: Optimalizované načítání textů s menším limitem
  const loadUserTexts = async (userId: string, page: number = 0, append: boolean = false): Promise<void> => {
    setIsLoadingTexts(true);
    try {
      const limit = page === 0 ? PERFORMANCE_LIMITS.TEXTS_INITIAL : PERFORMANCE_LIMITS.TEXTS_PAGE;
      const offset = page === 0 ? 0 : PERFORMANCE_LIMITS.TEXTS_INITIAL + (page - 1) * PERFORMANCE_LIMITS.TEXTS_PAGE;

      const { data, error } = await supabase
        .from('user_texts')
        .select('id, title, content, status, created_at')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .range(offset, offset + limit - 1);

      if (error) {
        console.error('Error loading user texts:', error);
        return;
      }

      if (append) {
        setUserTexts(prev => [...prev, ...(data || [])]);
      } else {
        setUserTexts(data || []);
      }

      // **OPTIMALIZACE**: Track pagination
      setHasMoreTexts((data || []).length === limit);
      if (append) {
        setTextsPage(page);
      }
    } catch (error) {
      console.error('Error loading user texts:', error);
    } finally {
      setIsLoadingTexts(false);
    }
  };

  // **OPTIMALIZACE**: Lazy loading functions
  const loadMoreFiles = async () => {
    if (!user || !hasMoreFiles || isLoadingFiles) return;
    await loadUserFiles(user.id, filesPage + 1, true);
  };

  const loadMoreUrls = async () => {
    if (!user || !hasMoreUrls || isLoadingUrls) return;
    await loadUserUrls(user.id, urlsPage + 1, true);
  };

  const loadMoreTexts = async () => {
    if (!user || !hasMoreTexts || isLoadingTexts) return;
    await loadUserTexts(user.id, textsPage + 1, true);
  };

  const saveUrl = async (url: string) => {
    if (!user) return;
    
    setIsSavingUrl(true);
    try {
      // Import URL security utilities
      const { processUrlSecurely } = await import("@/utils/urlSecurity");
      
      // Process URL with comprehensive security checks
      const urlResult = await processUrlSecurely(url, user.id);
      
      if (!urlResult.success) {
        throw new Error(urlResult.error || "URL nelze zpracovat");
      }

      const { data, error } = await supabase
        .from('user_urls')
        .insert({
          user_id: user.id,
          url: url,
          title: urlResult.data?.title || new URL(url).hostname,
          description: urlResult.data?.description || null,
          content: urlResult.data?.content || null,
          status: 'processed'
        })
        .select()
        .single();

      if (error) {
        throw error;
      }

      // Add to local state
      setUserUrls(prev => [data, ...prev]);
      
      // Log activity with security info
      await logActivity(
        'url_add',
        `URL přidána: ${urlResult.data?.title || 'Neznámá'}`,
        `Přidána a zpracována URL adresa ${url}`,
        { 
          url, 
          title: urlResult.data?.title,
          securityChecks: 'passed'
        }
      );
      
      toast({ 
        title: "URL přidána", 
        description: `URL byla úspěšně zpracována a přidána do vašich dat` 
      });
      
    } catch (error: any) {
      errorHandler.handleError(error, { 
        context: 'save_url',
        customTitle: 'Chyba při ukládání URL'
      });
    } finally {
      setIsSavingUrl(false);
    }
  };

  const handleUrlSubmit = async () => {
    if (!urlInput.trim()) {
      toast({
        title: "Chyba",
        description: "Prosím zadejte URL adresu",
        variant: "destructive"
      });
      return;
    }

    await saveUrl(urlInput);
    setUrlInput(""); // Clear input after successful save
  };

  const handleTextSubmit = async () => {
    if (!textInput.trim()) {
      toast({
        title: "Chyba",
        description: "Prosím zadejte text",
        variant: "destructive"
      });
      return;
    }

    await saveText(textInput);
    setTextInput(""); // Clear input after successful save
  };

  const saveText = async (content: string) => {
    if (!user) return;
    
    setIsSavingText(true);
    try {
      // Import content moderation utilities
      const { moderateContent, sanitizeUserContent } = await import("@/utils/contentModeration");
      const { checkRateLimit, getRateLimitResetTime } = await import("@/utils/security");
      
      // Rate limiting check
      const rateLimitKey = `text_save_${user.id}_${Date.now().toString().slice(0, -5)}`;
      if (!checkRateLimit(rateLimitKey, 20, 60 * 60 * 1000)) { // 20 texts per hour
        const resetTime = getRateLimitResetTime(rateLimitKey, 60 * 60 * 1000);
        throw new Error(`Příliš mnoho textů. Zkuste to znovu za ${resetTime} minut.`);
      }
      
      // Moderate content
      const moderationResult = moderateContent(content);
      if (!moderationResult.isAllowed) {
        throw new Error(`Text nelze uložit: ${moderationResult.reasons[0]}`);
      }
      
      // Sanitize content
      const sanitizedContent = sanitizeUserContent(content);
      
      // Generate title from first few words
      const title = sanitizedContent.split(' ').slice(0, 5).join(' ') + (sanitizedContent.split(' ').length > 5 ? '...' : '');
      
      const { data, error } = await supabase
        .from('user_texts')
        .insert({
          user_id: user.id,
          title: title,
          content: sanitizedContent,
          status: 'processed'
        })
        .select()
        .single();

      if (error) {
        throw error;
      }

      // Add to local state
      setUserTexts(prev => [data, ...prev]);
      
      // Log activity with security info
      await logActivity(
        'text_add',
        `Text uložen: ${title}`,
        `Přidán nový text (${sanitizedContent.length} znaků)`,
        { 
          title, 
          contentLength: sanitizedContent.length,
          moderationScore: moderationResult.confidence,
          securityChecks: 'passed'
        }
      );
      
      toast({ 
        title: "Text uložen", 
        description: "Text byl úspěšně ověřen a uložen do vašich dat" 
      });
      
    } catch (error: any) {
      errorHandler.handleError(error, { 
        context: 'save_text',
        customTitle: 'Chyba při ukládání textu'
      });
    } finally {
      setIsSavingText(false);
    }
  };

  const downloadFile = async (filePath: string, fileName: string) => {
    try {
      const { data, error } = await supabase.storage
        .from('user-files')
        .download(filePath);

      if (error) {
        throw error;
      }

      // Create download link
      const url = URL.createObjectURL(data);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      // Log data export activity
      await logActivity(
        'data_export',
        `Soubor stažen: ${fileName}`,
        `Stažen soubor ${fileName} z úložiště`,
        { fileName, filePath, fileSize: data.size }
      );

      toast({
        title: "Soubor stažen",
        description: `${fileName} byl úspěšně stažen`
      });
    } catch (error: any) {
      errorHandler.handleError(error, { 
        context: 'download_file',
        customTitle: 'Chyba při stahování'
      });
    }
  };

  const deleteFile = async (filePath: string, fileName: string) => {
    try {
      const { error } = await supabase.storage
        .from('user-files')
        .remove([filePath]);

      if (error) {
        throw error;
      }

      // Reload files list
      if (user) {
        loadUserFiles(user.id);
      }

      // Log activity
      await logActivity(
        'file_delete',
        `Soubor smazán: ${fileName}`,
        `Smazán soubor ${fileName}`,
        { fileName, filePath }
      );

      toast({
        title: "Soubor smazán",
        description: `${fileName} byl úspěšně smazán`
      });
    } catch (error: any) {
      console.error('Delete error:', error);
      toast({
        title: "Chyba při mazání",
        description: error.message || "Nepodařilo se smazat soubor",
        variant: "destructive"
      });
    }
  };

  const deleteUrl = async (urlId: string) => {
    try {
      const urlToDelete = userUrls.find(u => u.id === urlId);
      
      const { error } = await supabase
        .from('user_urls')
        .delete()
        .eq('id', urlId);

      if (error) {
        throw error;
      }

      // Remove from local state
      setUserUrls(prev => prev.filter(url => url.id !== urlId));
      
      // Log activity
      await logActivity(
        'data_delete',
        `URL smazána: ${urlToDelete?.title || 'Neznámá'}`,
        `Smazána URL adresa ${urlToDelete?.url || ''}`,
        { urlId, title: urlToDelete?.title, url: urlToDelete?.url }
      );
      
      toast({
        title: "URL smazána",
        description: "URL byla úspěšně smazána"
      });
    } catch (error: any) {
      console.error('Delete URL error:', error);
      toast({
        title: "Chyba při mazání",
        description: "Nepodařilo se smazat URL",
        variant: "destructive"
      });
    }
  };

  const deleteText = async (textId: string) => {
    try {
      const textToDelete = userTexts.find(t => t.id === textId);
      
      const { error } = await supabase
        .from('user_texts')
        .delete()
        .eq('id', textId);

      if (error) {
        throw error;
      }

      // Remove from local state
      setUserTexts(prev => prev.filter(text => text.id !== textId));
      
      // Log activity
      await logActivity(
        'data_delete',
        `Text smazán: ${textToDelete?.title || 'Bez názvu'}`,
        `Smazán text (${textToDelete?.content?.length || 0} znaků)`,
        { textId, title: textToDelete?.title, contentLength: textToDelete?.content?.length }
      );
      
      toast({
        title: "Text smazán",
        description: "Text byl úspěšně smazán"
      });
    } catch (error: any) {
      console.error('Delete text error:', error);
      toast({
        title: "Chyba při mazání",
        description: "Nepodařilo se smazat text",
        variant: "destructive"
      });
    }
  };

  const updateText = async (textId: string, content: string) => {
    if (!user) return;
    
    setIsSavingText(true);
    try {
      // Generate title from first few words
      const title = content.split(' ').slice(0, 5).join(' ') + (content.split(' ').length > 5 ? '...' : '');
      
      const { data, error } = await supabase
        .from('user_texts')
        .update({
          title: title,
          content: content,
          status: 'processed'
        })
        .eq('id', textId)
        .select()
        .single();

      if (error) {
        throw error;
      }

      // Update local state
      setUserTexts(prev => prev.map(text => 
        text.id === textId ? data : text
      ));
      
      // Log activity
      await logActivity(
        'text_edit',
        `Text upraven: ${title}`,
        `Upraven text (${content.length} znaků)`,
        { textId, title, contentLength: content.length }
      );
      
      toast({ 
        title: "Text upraven", 
        description: "Text byl úspěšně upraven" 
      });
      
    } catch (error: any) {
      console.error('Error updating text:', error);
      toast({ 
        title: "Chyba", 
        description: "Nepodařilo se upravit text", 
        variant: "destructive" 
      });
    } finally {
      setIsSavingText(false);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    console.log('=== FILE UPLOAD DIAGNOSTICS START ===');
    console.log('Files to upload:', files.length);
    console.log('User:', user);
    console.log('User ID:', user?.id);

    // Import security utilities
    const { validateFiles, validateFile, generateSecureFilePath, checkFileSignature } = await import("@/utils/fileValidation");
    const { sanitizeInput, checkRateLimit, getRateLimitResetTime } = await import("@/utils/security");

    setIsUploading(true);
    setUploadProgress(0);

    try {
      // Check if user is authenticated
      if (!user) {
        console.error('User authentication failed - no user object');
        throw new Error("Uživatel není přihlášen");
      }

      if (!user.id) {
        console.error('User authentication failed - no user ID');
        throw new Error("Chyba autentifikace uživatele");
      }

      console.log('✓ User authentication OK');

      // Rate limiting for file uploads
      const rateLimitKey = `file_upload_${user.id}_${Date.now().toString().slice(0, -5)}`;
      if (!checkRateLimit(rateLimitKey, 10, 10 * 60 * 1000)) { // 10 uploads per 10 minutes
        const resetTime = getRateLimitResetTime(rateLimitKey, 10 * 60 * 1000);
        throw new Error(`Příliš mnoho nahrávaných souborů. Zkuste to znovu za ${resetTime} minut.`);
      }

      console.log('✓ Rate limit check OK');

      // Validate all files before uploading
      const validationResult = validateFiles(files, uploadedFiles.length);
      if (!validationResult.isValid) {
        console.error('File validation failed:', validationResult.errors);
        throw new Error(validationResult.errors[0]);
      }

      console.log('✓ File validation OK');

      const uploadResults = [];

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        console.log(`--- Processing file ${i + 1}/${files.length}: ${file.name} ---`);
        console.log('File size:', file.size, 'bytes');
        console.log('File type:', file.type);
        
        // Additional individual file validation with signature check
        const fileValidation = validateFile(file);
        if (!fileValidation.isValid) {
          console.error('Individual file validation failed:', fileValidation.errors);
          throw new Error(`${file.name}: ${fileValidation.errors[0]}`);
        }

        console.log('✓ Individual file validation OK');

        // Check file signature (basic malware protection)
        const isValidSignature = await checkFileSignature(file);
        if (!isValidSignature) {
          console.warn(`File signature validation failed for: ${file.name}`);
          // Note: We log this but don't block upload for text files that don't have signatures
        }

        console.log('✓ File signature check completed');

        // Generate secure file path
        const filePath = generateSecureFilePath(user.id, file.name);
        console.log('Generated file path:', filePath);
        console.log('File path length:', filePath.length);
        console.log('File path components:', filePath.split('/'));

        // Validate the generated path
        if (!filePath || filePath.split('/').length !== 2) {
          console.error('Invalid file path generated:', filePath);
          throw new Error(`Invalid file path generated: ${filePath}`);
        }

        // Additional validation for Supabase Storage key requirements
        const fileName = filePath.split('/')[1];
        if (fileName.length > 100) {
          console.error('Generated filename too long:', fileName.length, fileName);
          throw new Error(`Generated filename too long: ${fileName.length} characters`);
        }

        // Check for invalid characters that Supabase doesn't allow
        const invalidChars = /[^a-zA-Z0-9._/-]/g;
        if (invalidChars.test(filePath)) {
          console.error('Invalid characters in file path:', filePath);
          throw new Error(`Invalid characters in file path: ${filePath}`);
        }

        console.log('✓ File path validation OK');
        console.log('About to upload to Supabase storage...');

        // Upload to Supabase Storage with enhanced security
        const { data, error } = await supabase.storage
          .from('user-files')
          .upload(filePath, file, {
            cacheControl: '3600',
            upsert: false,
            contentType: file.type, // Explicit content type
          });

        if (error) {
          console.error('❌ Supabase upload error details:');
          console.error('Error message:', error.message);
          console.error('Full error object:', error);
          console.error('Upload parameters:');
          console.error('- Bucket: user-files');
          console.error('- File path:', filePath);
          console.error('- File size:', file.size);
          console.error('- Content type:', file.type);
          console.error('- Cache control: 3600');
          console.error('- Upsert: false');
          throw new Error(`Chyba při nahrávání ${file.name}: ${error.message}`);
        }

        console.log('✅ Upload successful:', data);
        uploadResults.push({ fileName: file.name, path: filePath, size: file.size, type: file.type });

        // Update progress
        setUploadProgress(((i + 1) / files.length) * 100);
      }

      console.log('✅ All files uploaded successfully');

      toast({ 
        title: "Soubory nahrány", 
        description: `${files.length} soubor(ů) bylo úspěšně nahráno a ověřeno` 
      });

      // Reload files list to show new uploads
      console.log('Reloading files list...');
      loadUserFiles(user.id);

      // Log activity for file uploads with security info
      await logActivity(
        'file_upload',
        `${files.length} soubor(ů) nahráno`,
        `Úspěšně nahráno a ověřeno ${files.length} soubor(ů)`,
        { 
          fileCount: files.length, 
          files: uploadResults,
          securityChecks: 'passed'
        }
      );

      console.log('=== FILE UPLOAD DIAGNOSTICS END (SUCCESS) ===');

    } catch (error: any) {
      console.error('=== FILE UPLOAD DIAGNOSTICS END (ERROR) ===');
      console.error('Upload error details:', error);
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
      
      toast({ 
        title: "Chyba při nahrávání", 
        description: error.message || "Nepodařilo se nahrát soubory. Zkuste to prosím později.", 
        variant: "destructive" 
      });
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
      // Reset file input
      if (event.target) {
        event.target.value = '';
      }
    }
  };

  return {
    // State - data collections
    uploadedFiles,
    userUrls,
    userTexts,
    
    // State - inputs
    urlInput,
    setUrlInput,
    textInput,
    setTextInput,
    
    // State - upload progress
    uploadProgress,
    isUploading,
    
    // State - loading indicators
    isLoadingFiles,
    isLoadingUrls,
    isLoadingTexts,
    isSavingUrl,
    isSavingText,
    
    // **OPTIMALIZACE**: Pagination state
    hasMoreFiles,
    hasMoreUrls,
    hasMoreTexts,
    
    // Actions - loading data
    loadUserFiles,
    loadUserUrls,
    loadUserTexts,
    
    // **OPTIMALIZACE**: Lazy loading actions
    loadMoreFiles,
    loadMoreUrls,
    loadMoreTexts,
    
    // Actions - saving data
    saveUrl,
    saveText,
    
    // Actions - deleting data
    deleteFile,
    deleteUrl,
    deleteText,
    updateText,
    
    // Actions - downloading
    downloadFile,
    
    // Actions - form handlers
    handleUrlSubmit,
    handleTextSubmit,
    handleFileUpload,
  };
}; 