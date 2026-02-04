
export interface GeneralConfigData {
    name: string;
    historyCutoffMonths: number;
    earlyTimeCutoffMonths: number;
    detectPeakRate: boolean;
    peakRateSearchWindow: number;
  }
  
  export interface SegmentationConfigData {
    name: string;
    method: string;
    targetSegment: string;
    fallbackToPreviousSegment: boolean;
    parameters: {
      model: string;
      penalty: number;
      segmentMinLength: number;
      jumpSize: number;
    };
  }
  
  export interface OutlierConfigData {
    name: string;
    method: string;
    parameters: {
      probabilityThreshold: number;
      contamination: number;
      numIterations: number;
    };
  }

  interface BaseProductionStreamConfigData {
    stream: string;
    modelType: string;
    model: string;
    qiBoundType: string;
    lossFunction: string;
    residualFunction: string;
    alpha: number;
    maxMonthsOnline: number;
  }
  
  interface UnbiasedProductionStreamConfigData
    extends BaseProductionStreamConfigData {
    modelType: 'unbiased';
    initialGuess: Record<string, number>;
    lowerBounds: Record<string, number>;
    upperBounds: Record<string, number>;
    lockedParameters: Record<string, number | null>;
  }
  
  interface BiasedProductionStreamConfigData
    extends BaseProductionStreamConfigData {
    modelType: 'biased';
    lossFunction: string;
    initialGuess: Record<string, number>;
    lowerBounds: Record<string, number>;
    upperBounds: Record<string, number>;
    lockedParameters: Record<
      string,
      number | null
    >;
    distributions: Record<string, string>;
    residualSigma: number;
    probabilityDistance: number;
    constrainEur: boolean;
  }
  
  interface EarlyTimeProductionStreamConfigData
    extends BaseProductionStreamConfigData {
    modelType: 'early_time';
    lossFunction: string;
    residualSigma: number;
    probabilityDistance: number;
    eurToleranceFactor: number;
    lateralLengthDegradationFactor: number;
    lateralLengthDegradationFt: number;
    initialGuess: Record<string, number>;
    lowerBounds: Record<string, number>;
    upperBounds: Record<string, number>;
    lockedParameters: Record<string, number | null>;
  }
  
  interface RampUpProductionStreamConfigData
    extends BaseProductionStreamConfigData {
    modelType: 'ramp_up';
    initialGuess: Record<string, number>;
    lowerBounds: Record<string, number>;
    upperBounds: Record<string, number>;
    lockedParameters: Record<string, number | null>;
    earlyTimeRampUpOnly: boolean;
  }
  
  export type ProductionStreamConfigData =
    | UnbiasedProductionStreamConfigData
    | BiasedProductionStreamConfigData
    | EarlyTimeProductionStreamConfigData
    | RampUpProductionStreamConfigData;

interface AreaConfigsAttributes {
    areaGeometryId: string | null;
    formationId: string | null;
    developmentType: string;
    generalConfigAttributes: GeneralConfigData;
    segmentationConfigAttributes: SegmentationConfigData;
    outlierConfigAttributes: OutlierConfigData;
    productionStreamConfigsAttributes: ProductionStreamConfigData[];
}

export interface ScenarioForm {
    name: string,
    timeFormat: string,
    diFormat: string,
    qiFormat: string,
    durationOption: string,
    durationFormat: string;
    durationPeriod: number;
    notes: string;
    createdBy: string;
    areaConfigsAttributes: AreaConfigsAttributes[];
}

export type ScenarioFormData = ScenarioForm[];