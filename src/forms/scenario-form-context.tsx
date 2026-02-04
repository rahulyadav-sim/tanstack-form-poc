import { createContext, useContext } from "react";
import { useForm, revalidateLogic } from "@tanstack/react-form";
import { defaultValues } from "./default-values";
import type { ScenarioForm } from "./types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
interface ScenarioFormContextType {
  form: any;
}

export const ScenarioFormContext = createContext<ScenarioFormContextType | null>(null);

// Regular field validations
const onChangeValidation = (value: ScenarioForm) => {
  const errors: Record<string, string> = {};
  
  // Basic form validation
  if (!value.name || value.name.trim().length === 0) {
    errors.name = 'Name is required';
  }
  
  if (!value.diFormat) {
    errors.diFormat = 'DI format is required';
  }
  
  if (!value.qiFormat) {
    errors.qiFormat = 'QI format is required';
  }
  
  if (!value.durationOption) {
    errors.durationOption = 'Duration option is required';
  }
  
  if (!value.durationFormat) {
    errors.durationFormat = 'Duration format is required';
  }
  
  if (!value.durationPeriod) {
    errors.durationPeriod = 'Duration period is required';
  } else if (value.durationPeriod < 1) {
    errors.durationPeriod = 'Duration period must be greater than 1';
  } else if (value.durationPeriod > 100) {
    errors.durationPeriod = 'Duration period must be less than 100';
  }
  
  // Area config validation
  if (value.areaConfigsAttributes && value.areaConfigsAttributes[0]) {
    const areaConfig = value.areaConfigsAttributes[0];
    
    if (!areaConfig.developmentType || areaConfig.developmentType.trim().length === 0) {
      errors['areaConfigsAttributes[0].developmentType'] = 'Development type is required';
    }
    
    if (!areaConfig.areaGeometryId) {
      errors['areaConfigsAttributes[0].areaGeometryId'] = 'Area geometry is required';
    }
  }
  
  return Object.keys(errors).length > 0 ? errors : undefined;
};

// Cross-field validations (dynamic)
const onDynamicValidation = (value: ScenarioForm) => {
  const errors: Record<string, string> = {};
  
  // Cross-field validation for production streams
  if (value.areaConfigsAttributes && value.areaConfigsAttributes[0]) {
    const areaConfig = value.areaConfigsAttributes[0];
    
    if (areaConfig.productionStreamConfigsAttributes) {
      areaConfig.productionStreamConfigsAttributes.forEach((stream, index) => {
        // Validate max months online against early time cutoff
        if (stream.modelType === 'early_time' && 
            stream.maxMonthsOnline > areaConfig.generalConfigAttributes.earlyTimeCutoffMonths) {
          const errorKey = `areaConfigsAttributes[0].productionStreamConfigsAttributes[${index}].maxMonthsOnline`;
          errors[errorKey] = 'Max months online cannot be greater than early time cutoff months';
        }
      });
    }
  }
  
  return Object.keys(errors).length > 0 ? errors : undefined;
};

export const ScenarioFormProvider = ({ children }: { children: React.ReactNode }) => {
  const form = useForm({
    defaultValues: defaultValues,
    // REQUIRED for onDynamic to work! Set to 'change' to validate on every change
    validationLogic: revalidateLogic({ mode: 'change', modeAfterSubmission: 'change' }),
    validators: {
      onChange: ({ value }: { value: ScenarioForm }) => onChangeValidation(value),
      onDynamic: ({ value }: { value: ScenarioForm }) => onDynamicValidation(value),
    },
  });

  return (
    <ScenarioFormContext.Provider value={{ form }}>
      {children}
    </ScenarioFormContext.Provider>
  );
};


export const useScenarioForm = () => {
  const context = useContext(ScenarioFormContext);
  if (!context) {
    throw new Error('useScenarioForm must be used within a ScenarioFormProvider');
  }
  return context.form;
};