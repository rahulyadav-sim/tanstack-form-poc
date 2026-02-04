import type {   ProductionStreamConfigData, ScenarioForm} from "./types";


const getDefaultBiasedProductionStreamConfig = (stream: string): ProductionStreamConfigData => {
    return {
        stream,
        modelType: 'biased',
        model: 'modified_hyperbolic',
        qiBoundType: 'relative',
        lossFunction: 'cauchy',
        residualFunction: 'log',
        alpha: 1,
        maxMonthsOnline: 1000,
        initialGuess: {
            qi: 1,
            di: 50,
            bFactor: 1,
            dlim: 7

        },
        lowerBounds: {
            qi: 0.01,
            di: 7,
            bFactor: 0.01,
            dlim: 7
        },
        upperBounds: {
            qi: 3,
            di: 99,
            bFactor: 2,
            dlim: 7
        },
        lockedParameters: {
            dlim: 7
        },
        residualSigma: 0,
        probabilityDistance: 0,
        constrainEur: false,
        distributions: {
            qi: 'normal',
            di: 'normal',
            bFactor: 'normal',
            dlim: 'normal',
        },
    }
}

export const defaultValues:ScenarioForm  = {
    name: '',
    timeFormat: 'monthly',
    diFormat: 'effective',
    qiFormat: 'monthly',
    durationOption: 'production_start',
    durationFormat: 'yearly',
    durationPeriod: 30,
    notes: '',
    createdBy: '',
    areaConfigsAttributes: [{

        areaGeometryId: '',
        formationId: '',
        developmentType: '',
        generalConfigAttributes: {
            name: '',
            historyCutoffMonths: 0,
            earlyTimeCutoffMonths: 0,
            detectPeakRate: false,
            peakRateSearchWindow: 0,
        },
        segmentationConfigAttributes: {
            name: '',
            method: '',
            targetSegment: '',
            fallbackToPreviousSegment: false,
            parameters: {
                model: 'modified_hyperbolic',
                penalty: 1,
                segmentMinLength: 1,
                jumpSize: 1,
            },
        },
        outlierConfigAttributes: {
            name: '',
            method: '',
            parameters: {
                probabilityThreshold: 0.01,
                contamination: 0.01,
                numIterations: 10,
            },
        },
        productionStreamConfigsAttributes: [
            getDefaultBiasedProductionStreamConfig('oil'),
            getDefaultBiasedProductionStreamConfig('gas'),
            getDefaultBiasedProductionStreamConfig('water'),
        ],
    
    }],
}