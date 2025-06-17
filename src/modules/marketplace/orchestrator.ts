import { 
  MarketplaceGenerationResult, 
  GenerationProgress, 
  GenerationStep 
} from './types';
import { MarketplaceAnalysisModule } from './analysis';
import { MarketplaceGenerationModule } from './generation';
import { useMarketplaceHistory } from '@/hooks/useMarketplaceHistory';
import { 
  MarketplaceAgentConfig, 
  MarketplaceAnalysis,
  ProductAnalysis,
  ImageAnalysis 
} from '@/types/marketplace-prodejce';

export class MarketplaceOrchestrator {
  private analysisModule: MarketplaceAnalysisModule;
  private generationModule: MarketplaceGenerationModule;
  private progressCallback?: (progress: GenerationProgress) => void;

  constructor() {
    this.analysisModule = new MarketplaceAnalysisModule();
    this.generationModule = new MarketplaceGenerationModule();
  }

  /**
   * Set progress callback for UI updates
   */
  setProgressCallback(callback: (progress: GenerationProgress) => void) {
    this.progressCallback = callback;
  }

  /**
   * Execute complete marketplace analysis and generation workflow
   */
  async executeWorkflow(
    images: File[], 
    config: MarketplaceAgentConfig,
    saveToHistory: boolean = true
  ): Promise<MarketplaceGenerationResult> {
    let currentStep = 0;
    let steps: GenerationStep[] = [];
    
    try {
      // Initialize steps
      const analysisSteps = this.analysisModule.createAnalysisSteps();
      const generationSteps = this.generationModule.createGenerationSteps(config.platforms);
      steps = [...analysisSteps, ...generationSteps];
      
      this.updateProgress(currentStep, steps);

      // Step 1: Validate inputs
      this.updateStepStatus(steps, 'prepare', 'running');
      this.updateProgress(currentStep, steps);

      const imageValidation = await this.analysisModule.validateImages(images);
      if (!imageValidation.valid) {
        throw new Error(`Validace obrázků selhala: ${imageValidation.errors.join(', ')}`);
      }

      await this.delay(500); // UX delay
      this.updateStepStatus(steps, 'prepare', 'completed');
      currentStep++;
      this.updateProgress(currentStep, steps);

      // Step 2: Analyze images
      this.updateStepStatus(steps, 'ai_analysis', 'running');
      this.updateProgress(currentStep, steps);

      const imageAnalysis = await this.analysisModule.analyzeImages(images, config);
      
      await this.delay(1000);
      this.updateStepStatus(steps, 'ai_analysis', 'completed');
      currentStep++;
      this.updateProgress(currentStep, steps);

      // Step 3: Parse and validate results
      this.updateStepStatus(steps, 'parse_results', 'running');
      this.updateProgress(currentStep, steps);

      // Convert to ProductAnalysis for consistency
      const productAnalysis: ProductAnalysis = {
        title: imageAnalysis.productName,
        description: imageAnalysis.description,
        category: imageAnalysis.category,
        condition: imageAnalysis.condition,
        features: imageAnalysis.features,
        specifications: imageAnalysis.specifications,
        price: imageAnalysis.estimatedValue?.max || 1000,
        images: images.map(file => URL.createObjectURL(file))
      };

      await this.delay(500);
      this.updateStepStatus(steps, 'parse_results', 'completed');
      currentStep++;
      this.updateProgress(currentStep, steps);

      // Step 4: Prepare data for generation
      this.updateStepStatus(steps, 'prepare_data', 'running');
      this.updateProgress(currentStep, steps);

      await this.delay(300);
      this.updateStepStatus(steps, 'prepare_data', 'completed');
      currentStep++;
      this.updateProgress(currentStep, steps);

      // Step 5: Generate advertisements
      this.updateStepStatus(steps, 'generate_content', 'running');
      this.updateProgress(currentStep, steps);

      const generatedAds = await this.generationModule.generateAds(productAnalysis, config);
      
      await this.delay(1500);
      this.updateStepStatus(steps, 'generate_content', 'completed');
      currentStep++;
      this.updateProgress(currentStep, steps);

      // Step 6: SEO optimization
      this.updateStepStatus(steps, 'optimize_seo', 'running');
      this.updateProgress(currentStep, steps);

      // Simulate SEO optimization
      await this.delay(800);
      this.updateStepStatus(steps, 'optimize_seo', 'completed');
      currentStep++;
      this.updateProgress(currentStep, steps);

      // Step 7: Generate recommendations
      this.updateStepStatus(steps, 'generate_recommendations', 'running');
      this.updateProgress(currentStep, steps);

      const recommendations = await this.generationModule.generateRecommendations(productAnalysis, config);
      
      await this.delay(600);
      this.updateStepStatus(steps, 'generate_recommendations', 'completed');
      currentStep++;
      this.updateProgress(currentStep, steps);

      // Step 8: Generate estimates
      const estimatedResults = await this.generationModule.generateEstimates(productAnalysis, config);

      // Step 9: Finalize
      this.updateStepStatus(steps, 'finalize', 'running');
      this.updateProgress(currentStep, steps);

      // Compile final analysis
      const finalAnalysis: MarketplaceAnalysis = {
        productAnalysis,
        generatedAds,
        recommendations,
        estimatedResults
      };

      await this.delay(500);
      this.updateStepStatus(steps, 'finalize', 'completed');
      currentStep++;
      this.updateProgress(currentStep, steps, true);

      // Save to history if requested
      if (saveToHistory) {
        try {
          // Note: This would need to be called from the component that has access to the hook
          console.log('Analysis ready to be saved to history');
        } catch (historyError) {
          console.warn('Failed to save to history:', historyError);
          // Don't fail the entire operation for history save failure
        }
      }

      return {
        success: true,
        analysis: finalAnalysis
      };

    } catch (error) {
      console.error('Workflow execution failed:', error);
      
      // Mark current step as error
      if (steps.length > currentStep) {
        this.updateStepStatus(steps, steps[currentStep].id, 'error', error instanceof Error ? error.message : 'Neznámá chyba');
        this.updateProgress(currentStep, steps, false, true);
      }

      return {
        success: false,
        error: error instanceof Error ? error.message : 'Neznámá chyba při generování',
        debugInfo: {
          currentStep,
          steps,
          error
        }
      };
    }
  }

  /**
   * Execute workflow for existing product data (without image analysis)
   */
  async executeProductWorkflow(
    productData: any,
    config: MarketplaceAgentConfig,
    saveToHistory: boolean = true
  ): Promise<MarketplaceGenerationResult> {
    let currentStep = 0;
    let steps: GenerationStep[] = [];
    
    try {
      // Initialize steps (skip image analysis)
      steps = this.generationModule.createGenerationSteps(config.platforms);
      this.updateProgress(currentStep, steps);

      // Step 1: Prepare data
      this.updateStepStatus(steps, 'prepare_data', 'running');
      this.updateProgress(currentStep, steps);

      const productAnalysis = await this.analysisModule.analyzeProduct(productData, config);
      
      await this.delay(500);
      this.updateStepStatus(steps, 'prepare_data', 'completed');
      currentStep++;
      this.updateProgress(currentStep, steps);

      // Continue with generation workflow...
      return this.continueGenerationWorkflow(productAnalysis, config, steps, currentStep, saveToHistory);

    } catch (error) {
      console.error('Product workflow execution failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Neznámá chyba při zpracování produktu'
      };
    }
  }

  /**
   * Continue generation workflow from product analysis
   */
  private async continueGenerationWorkflow(
    productAnalysis: ProductAnalysis,
    config: MarketplaceAgentConfig,
    steps: GenerationStep[],
    currentStep: number,
    saveToHistory: boolean
  ): Promise<MarketplaceGenerationResult> {
    // Step 2: Generate content
    this.updateStepStatus(steps, 'generate_content', 'running');
    this.updateProgress(currentStep, steps);

    const generatedAds = await this.generationModule.generateAds(productAnalysis, config);
    
    await this.delay(1500);
    this.updateStepStatus(steps, 'generate_content', 'completed');
    currentStep++;
    this.updateProgress(currentStep, steps);

    // Step 3: SEO optimization
    this.updateStepStatus(steps, 'optimize_seo', 'running');
    this.updateProgress(currentStep, steps);

    await this.delay(800);
    this.updateStepStatus(steps, 'optimize_seo', 'completed');
    currentStep++;
    this.updateProgress(currentStep, steps);

    // Step 4: Generate recommendations
    this.updateStepStatus(steps, 'generate_recommendations', 'running');
    this.updateProgress(currentStep, steps);

    const recommendations = await this.generationModule.generateRecommendations(productAnalysis, config);
    const estimatedResults = await this.generationModule.generateEstimates(productAnalysis, config);
    
    await this.delay(600);
    this.updateStepStatus(steps, 'generate_recommendations', 'completed');
    currentStep++;
    this.updateProgress(currentStep, steps);

    // Step 5: Finalize
    this.updateStepStatus(steps, 'finalize', 'running');
    this.updateProgress(currentStep, steps);

    const finalAnalysis: MarketplaceAnalysis = {
      productAnalysis,
      generatedAds,
      recommendations,
      estimatedResults
    };

    await this.delay(500);
    this.updateStepStatus(steps, 'finalize', 'completed');
    currentStep++;
    this.updateProgress(currentStep, steps, true);

    return {
      success: true,
      analysis: finalAnalysis
    };
  }

  /**
   * Update step status
   */
  private updateStepStatus(
    steps: GenerationStep[], 
    stepId: string, 
    status: GenerationStep['status'],
    error?: string
  ) {
    const step = steps.find(s => s.id === stepId);
    if (step) {
      step.status = status;
      if (error) step.error = error;
      if (status === 'completed') step.progress = 100;
      if (status === 'running') step.progress = 50;
    }
  }

  /**
   * Update overall progress
   */
  private updateProgress(
    currentStep: number, 
    steps: GenerationStep[], 
    isCompleted: boolean = false,
    hasError: boolean = false
  ) {
    const totalSteps = steps.length;
    const overallProgress = isCompleted ? 100 : Math.floor((currentStep / totalSteps) * 100);
    
    const progress: GenerationProgress = {
      currentStep,
      totalSteps,
      steps: [...steps], // Create copy to avoid mutations
      overallProgress,
      isCompleted,
      hasError
    };

    if (this.progressCallback) {
      this.progressCallback(progress);
    }
  }

  /**
   * Add artificial delay for better UX
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Get module information
   */
  getModuleInfo() {
    return {
      orchestrator: {
        name: 'MarketplaceOrchestrator',
        version: '1.0.0',
        description: 'Main coordinator for marketplace operations'
      },
      analysis: {
        name: this.analysisModule.name,
        version: this.analysisModule.version,
        description: this.analysisModule.description
      },
      generation: {
        name: this.generationModule.name,
        version: this.generationModule.version,
        description: this.generationModule.description
      }
    };
  }
} 