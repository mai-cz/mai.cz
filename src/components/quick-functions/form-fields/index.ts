// Export všech form field kategorií podle skutečných kategorií v aplikaci
export { EshoparFormFields } from './eshopar-form-fields';
export { BazaristFormFields } from './bazarist-form-fields';
export { MarketakFormFields } from './marketak-form-fields';
export { RealitakFormFields } from './realitak-form-fields';
export { AutoMotoFormFields } from './auto-moto-form-fields';
export { FreelancerFormFields } from './freelancer-form-fields';
export { StudentFormFields } from './student-form-fields';
export { PodnikatelFormFields } from './podnikatel-form-fields';

// Helper funkce pro vykreslování form fields podle typu
export { renderFormFieldsByType, validateFormFieldsByType } from './form-field-renderer.tsx'; 