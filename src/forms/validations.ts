import type { ScenarioForm } from "./types"

export const validateScenarioForm = (form: ScenarioForm) => {

    const errors: Record<string, string | Record<string, string>[]> = {};

    if(!form.diFormat) {
        errors.diFormat = 'Di format is required';
    }
    if(!form.qiFormat) {
        errors.qiFormat = 'Qi format is required';
    }
    if(!form.durationOption) {
        errors.durationOption = 'Duration option is required';
    }
    if(!form.durationFormat) {
        errors.durationFormat = 'Duration format is required';
    }

    if(!form.durationPeriod) {
        errors.durationPeriod = 'Duration period is required';
    }else if(form.durationPeriod < 1) {
        errors.durationPeriod = 'Duration period must be greater than 1';
    }else if(form.durationPeriod > 100) {
        errors.durationPeriod = 'Duration period must be less than 100';
    }


    const [areaConfigsAttributes] = form.areaConfigsAttributes;

    const areaConfigErrors: Record<string, string> = {};

    if(!areaConfigsAttributes.developmentType) {
        areaConfigErrors.developmentType = 'Development type is required';
    }

    const productionStreamConfigsErrors: Record<string, string>[] = [];

    areaConfigsAttributes.productionStreamConfigsAttributes.forEach((productionStreamConfig) => {
        const productionStreamConfigErrors: Record<string, string> = {};
        if(productionStreamConfig.modelType === 'early_time' && productionStreamConfig.maxMonthsOnline > areaConfigsAttributes.generalConfigAttributes.earlyTimeCutoffMonths) {
            productionStreamConfigErrors.maxMonthsOnline = 'Max months online cannot be greater than early time cutoff months';
        }


        
        if(Object.keys(productionStreamConfigErrors).length > 0) {
            productionStreamConfigsErrors.push(productionStreamConfigErrors);
        }
    });



    if(!areaConfigsAttributes.areaGeometryId) {
        areaConfigErrors.areaGeometryId = 'Area geometry is required';
    }
    

    if(Object.keys(areaConfigErrors).length > 0) {
        errors.areaConfigsAttributes = [areaConfigErrors];
    }

    if(Object.keys(errors).length > 0) {
        return errors;
    }

    return undefined;
}


export const getValidationRange = (
    paramName: string,
    modelType: string,
    model: string,
    qiBoundType: string,
    diFormat: string
  ): [number, number] => {
    switch (paramName) {
      case 'qi':
        if (modelType === 'ramp_up' && model === 'linear') {
          if (qiBoundType === 'relative') return [-999.99, 999.99];
          else return [-100000000, 100000000];
        }
  
        if (qiBoundType === 'relative') return [0.01, 999.99];
  
        if (modelType === 'ramp_up') return [0, 100000000];
  
        return [1, 100000000];
  
      case 'di':
      case 'dlim':
        // Allow 0 to accommodate lower bounds
        if (diFormat === 'effective') {
          return [0.01, 99.99];
        }
        return [0.0001, 0.9999];
  
      case 'n':
        if (modelType === 'ramp_up' && model === 'exponential') {
          return [0, 9.9999];
        }
        return [0, 100000];
  
      case 'bFactor':
        return [0, 9.99];
  
      case 'ri':
        return [0, 10000];
  
      case 'tElf':
        return [1, 10000];
  
      case 'm':
        return [-1, 1];
  
      default:
        return [0, 100000000];
    }
  };