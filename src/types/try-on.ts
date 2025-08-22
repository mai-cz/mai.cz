// Types specifically for the Try-On functionality
export interface PredefinedModel {
  id: string;
  name: string;
  src: string;
}

export interface TryOnImages {
  modelImage: File | null;
  modelImagePreview: string | null;
  garmentImage: File | null;
  garmentImagePreview: string | null;
}

export interface TryOnState extends TryOnImages {
  selectedPredefinedModel: string | null;
  isClothingTryOn: boolean;
}

export interface TryOnRequest {
  model_image: string;
  garment_image: string;
  text_description: string;
  variant_count: number;
  user_id?: string;
}

export interface TryOnCallbacks {
  onModelImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onGarmentImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onPredefinedModelSelect: (model: PredefinedModel) => void;
  onClearModelImage: () => void;
  onClearGarmentImage: () => void;
}

// Predefined models for try-on
export const PREDEFINED_MODELS: PredefinedModel[] = [
  {
    id: 'asian',
    name: 'Model 1',
    src: '/tryon-model-asian.webp'
  },
  {
    id: 'black',
    name: 'Model 2',
    src: '/tryon-model-black.webp'
  },
  {
    id: 'kid',
    name: 'Model 3',
    src: '/tryon-model-kid.webp'
  },
  {
    id: 'old',
    name: 'Model 4',
    src: '/tryon-model-old.webp'
  },
  {
    id: 'latino',
    name: 'Model 5',
    src: '/tryon-modelka-latino.webp'
  },
  {
    id: 'white',
    name: 'Model 6',
    src: '/tryon-modelka-white.jpg'
  }
];
