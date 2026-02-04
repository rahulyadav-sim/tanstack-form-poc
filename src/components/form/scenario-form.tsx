import { useScenarioForm } from "../../forms/scenario-form-context";

export const ScenarioForm = () => {
  const form = useScenarioForm();

  // Function to add a new production stream
  const addProductionStream = () => {
    const currentStreams = form.state.values.areaConfigsAttributes[0]?.productionStreamConfigsAttributes || [];
    const newStream = {
      stream: `stream_${currentStreams.length + 1}`,
      modelType: 'biased',
      model: 'modified_hyperbolic',
      qiBoundType: 'relative',
      lossFunction: 'cauchy',
      residualFunction: 'log',
      alpha: 1,
      maxMonthsOnline: 1000,
      initialGuess: { qi: 1, di: 50, bFactor: 1, dlim: 7 },
      lowerBounds: { qi: 0.01, di: 7, bFactor: 0.01, dlim: 7 },
      upperBounds: { qi: 3, di: 99, bFactor: 2, dlim: 7 },
      lockedParameters: { dlim: 7 },
      residualSigma: 0,
      probabilityDistance: 0,
      constrainEur: false,
      distributions: { qi: 'normal', di: 'normal', bFactor: 'normal', dlim: 'normal' },
    };

    form.setFieldValue('areaConfigsAttributes[0].productionStreamConfigsAttributes', [
      ...currentStreams,
      newStream,
    ]);
  };

  // Function to remove a production stream
  const removeProductionStream = (indexToRemove: number) => {
    const currentStreams = form.state.values.areaConfigsAttributes[0]?.productionStreamConfigsAttributes || [];
    const updatedStreams = currentStreams.filter((_: any, index: number) => index !== indexToRemove);
    form.setFieldValue('areaConfigsAttributes[0].productionStreamConfigsAttributes', updatedStreams);
  };

  return (
    <div style={{ padding: '20px', width: '800px', minHeight: '100vh' }}>
      <h2 style={{ color: '#e0e0e0' }}>Scenario Form</h2>
      
      <form.Subscribe
        selector={(state: any) => ({
          onChangeErrors: state.errorMap?.onChange as Record<string, string> | undefined,
          onDynamicErrors: state.errorMap?.onDynamic as Record<string, string> | undefined,
          isValid: state.isValid,
          isDirty: state.isDirty,
          // Track dirty state for fields involved in cross-field validation
          earlyTimeCutoffIsDirty: state.fieldMeta['areaConfigsAttributes[0].generalConfigAttributes.earlyTimeCutoffMonths']?.isDirty,
        })}
      >
        {({ onChangeErrors, onDynamicErrors, isValid, isDirty, earlyTimeCutoffIsDirty }: any) => {
          // Merge onChange and onDynamic errors
          const errors = { ...onChangeErrors, ...onDynamicErrors };
          const canSubmit = isDirty && isValid;
          const formValues = form.state.values;
          
          return (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
                form.handleSubmit();
              }}
              style={{ 
                backgroundColor: '#1e1e1e',
                padding: '20px',
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.5)',
                border: '1px solid #333'
              }}
            >
              {/* Name Field */}
              <form.Field name="name">
                {(field: any) => (
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ color: '#e0e0e0' }}>
                      <strong>Scenario Name:</strong>
                    </label>
                    <input
                      type="text"
                      onChange={(e) => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      value={field.state.value}
                      style={{ 
                        display: 'block', 
                        marginTop: '5px', 
                        padding: '8px', 
                        width: '100%',
                        border: '1px solid #444',
                        borderRadius: '4px',
                        backgroundColor: '#2d2d2d',
                        color: '#e0e0e0',
                        boxSizing: 'border-box'
                      }}
                    />
                    {field.state.meta.isDirty && errors?.name && (
                      <p style={{ color: '#dc3545', margin: '5px 0 0 0', fontSize: '14px' }}>
                        {errors.name}
                      </p>
                    )}
                  </div>
                )}
              </form.Field>

              {/* Time Format Field */}
              <form.Field name="timeFormat">
                {(field: any) => (
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ color: '#e0e0e0' }}>
                      <strong>Time Format:</strong>
                    </label>
                    <select
                      onChange={(e) => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      value={field.state.value}
                      style={{ 
                        display: 'block', 
                        marginTop: '5px', 
                        padding: '8px', 
                        width: '100%',
                        border: '1px solid #444',
                        borderRadius: '4px',
                        backgroundColor: '#2d2d2d',
                        color: '#e0e0e0',
                        boxSizing: 'border-box'
                      }}
                    >
                      <option value="monthly">Monthly</option>
                      <option value="yearly">Yearly</option>
                      <option value="daily">Daily</option>
                    </select>
                    {field.state.meta.isDirty && errors?.timeFormat && (
                      <p style={{ color: 'red', margin: '5px 0 0 0', fontSize: '14px' }}>
                        {errors.timeFormat}
                      </p>
                    )}
                  </div>
                )}
              </form.Field>

              {/* DI Format Field */}
              <form.Field name="diFormat">
                {(field: any) => (
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ color: '#e0e0e0' }}>
                      <strong>DI Format:</strong>
                    </label>
                    <select
                      onChange={(e) => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      value={field.state.value}
                      style={{ 
                        display: 'block', 
                        marginTop: '5px', 
                        padding: '8px', 
                        width: '100%',
                        border: '1px solid #444',
                        borderRadius: '4px',
                        backgroundColor: '#2d2d2d',
                        color: '#e0e0e0',
                        boxSizing: 'border-box'
                      }}
                    >
                      <option value="">Select DI Format</option>
                      <option value="effective">Effective</option>
                      <option value="nominal">Nominal</option>
                    </select>
                    {field.state.meta.isDirty && errors?.diFormat && (
                      <p style={{ color: '#dc3545', margin: '5px 0 0 0', fontSize: '14px' }}>
                        {errors.diFormat}
                      </p>
                    )}
                  </div>
                )}
              </form.Field>

              {/* QI Format Field */}
              <form.Field name="qiFormat">
                {(field: any) => (
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ color: '#e0e0e0' }}>
                      <strong>QI Format:</strong>
                    </label>
                    <select
                      onChange={(e) => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      value={field.state.value}
                      style={{ 
                        display: 'block', 
                        marginTop: '5px', 
                        padding: '8px', 
                        width: '100%',
                        border: '1px solid #444',
                        borderRadius: '4px',
                        backgroundColor: '#2d2d2d',
                        color: '#e0e0e0',
                        boxSizing: 'border-box'
                      }}
                    >
                      <option value="">Select QI Format</option>
                      <option value="monthly">Monthly</option>
                      <option value="yearly">Yearly</option>
                      <option value="daily">Daily</option>
                    </select>
                    {field.state.meta.isDirty && errors?.qiFormat && (
                      <p style={{ color: '#dc3545', margin: '5px 0 0 0', fontSize: '14px' }}>
                        {errors.qiFormat}
                      </p>
                    )}
                  </div>
                )}
              </form.Field>

              {/* Duration Period Field */}
              <form.Field name="durationPeriod">
                {(field: any) => (
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ color: '#e0e0e0' }}>
                      <strong>Duration Period:</strong>
                    </label>
                    <input
                      type="number"
                      onChange={(e) => field.handleChange(e.target.valueAsNumber)}
                      onBlur={field.handleBlur}
                      value={field.state.value}
                      style={{ 
                        display: 'block', 
                        marginTop: '5px', 
                        padding: '8px', 
                        width: '100%',
                        border: '1px solid #444',
                        borderRadius: '4px',
                        backgroundColor: '#2d2d2d',
                        color: '#e0e0e0',
                        boxSizing: 'border-box'
                      }}
                    />
                    {field.state.meta.isDirty && errors?.durationPeriod && (
                      <p style={{ color: '#dc3545', margin: '5px 0 0 0', fontSize: '14px' }}>
                        {errors.durationPeriod}
                      </p>
                    )}
                  </div>
                )}
              </form.Field>

              {/* Notes Field */}
              <form.Field name="notes">
                {(field: any) => (
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ color: '#e0e0e0' }}>
                      <strong>Notes:</strong>
                    </label>
                    <textarea
                      onChange={(e) => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      value={field.state.value}
                      rows={4}
                        style={{ 
                          display: 'block', 
                          marginTop: '5px', 
                          padding: '8px', 
                          width: '100%',
                          border: '1px solid #444',
                          borderRadius: '4px',
                          fontFamily: 'inherit',
                          backgroundColor: '#2d2d2d',
                          color: '#e0e0e0',
                          boxSizing: 'border-box'
                        }}
                    />
                    {field.state.meta.isDirty && errors?.notes && (
                      <p style={{ color: '#dc3545', margin: '5px 0 0 0', fontSize: '14px' }}>
                        {errors.notes}
                      </p>
                    )}
                  </div>
                )}
              </form.Field>

              {/* Area Configs Section */}
              <div style={{ 
                marginTop: '30px', 
                padding: '20px', 
                border: '2px solid #0d6efd', 
                borderRadius: '8px',
                backgroundColor: '#1a2332'
              }}>
                <h3 style={{ marginTop: 0, color: '#6ea8fe' }}>Area Configuration</h3>
                
                <form.Field name="areaConfigsAttributes[0].developmentType">
                  {(field: any) => (
                    <div style={{ marginBottom: '20px' }}>
                      <label style={{ color: '#e0e0e0' }}>
                        <strong>Development Type:</strong>
                      </label>
                      <input
                        type="text"
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        value={field.state.value}
                        style={{ 
                          display: 'block', 
                          marginTop: '5px', 
                          padding: '8px', 
                          width: '100%',
                          border: '1px solid #444',
                          borderRadius: '4px',
                          backgroundColor: '#2d2d2d',
                          color: '#e0e0e0',
                          boxSizing: 'border-box'
                        }}
                      />
                      {field.state.meta.isDirty && errors?.[`areaConfigsAttributes[0].developmentType`] && (
                        <p style={{ color: '#dc3545', margin: '5px 0 0 0', fontSize: '14px' }}>
                          {errors[`areaConfigsAttributes[0].developmentType`]}
                        </p>
                      )}
                    </div>
                  )}
                </form.Field>

                {/* General Config */}
                <div style={{ 
                  marginTop: '20px', 
                  padding: '15px', 
                  backgroundColor: '#1a2a2f', 
                  borderRadius: '6px',
                  border: '1px solid #0dcaf0'
                }}>
                  <h4 style={{ marginTop: 0, color: '#0dcaf0' }}>General Configuration</h4>
                  
                  {/* early time cutoff months */}
                  <form.Field name="areaConfigsAttributes[0].generalConfigAttributes.earlyTimeCutoffMonths">
                    {(field: any) => (
                      <div style={{ marginBottom: '15px' }}>
                        <label style={{ color: '#e0e0e0' }}>
                          <strong>Early Time Cutoff (Months):</strong>
                        </label>
                        <input
                          type="number"
                          onChange={(e) => field.handleChange(e.target.valueAsNumber)}
                          onBlur={field.handleBlur}
                          value={field.state.value}
                          style={{ 
                            display: 'block', 
                            marginTop: '5px', 
                            padding: '8px', 
                            width: '100%',
                            border: '1px solid #444',
                            borderRadius: '4px',
                            backgroundColor: '#2d2d2d',
                            color: '#e0e0e0',
                            boxSizing: 'border-box'
                          }}
                        />
                        {field.state.meta.isDirty && errors?.[`areaConfigsAttributes[0].generalConfigAttributes.earlyTimeCutoffMonths`] && (
                          <p style={{ color: '#dc3545', margin: '5px 0 0 0', fontSize: '14px' }}>
                            {errors[`areaConfigsAttributes[0].generalConfigAttributes.earlyTimeCutoffMonths`]}
                          </p>
                        )}
                      </div>
                    )}
                  </form.Field>

                  <form.Field name="areaConfigsAttributes[0].generalConfigAttributes.historyCutoffMonths">
                    {(field: any) => (
                      <div style={{ marginBottom: '15px' }}>
                        <label style={{ color: '#e0e0e0' }}>
                          <strong>History Cutoff (Months):</strong>
                        </label>
                        <input
                          type="number"
                          onChange={(e) => field.handleChange(e.target.valueAsNumber)}
                          onBlur={field.handleBlur}
                          value={field.state.value}
                          style={{ 
                            display: 'block', 
                            marginTop: '5px', 
                            padding: '8px', 
                            width: '100%',
                            border: '1px solid #444',
                            borderRadius: '4px',
                            backgroundColor: '#2d2d2d',
                            color: '#e0e0e0',
                            boxSizing: 'border-box'
                          }}
                        />
                        {field.state.meta.isDirty && errors?.[`areaConfigsAttributes[0].generalConfigAttributes.historyCutoffMonths`] && (
                          <p style={{ color: '#dc3545', margin: '5px 0 0 0', fontSize: '14px' }}>
                            {errors[`areaConfigsAttributes[0].generalConfigAttributes.historyCutoffMonths`]}
                          </p>
                        )}
                      </div>
                    )}
                  </form.Field>
                </div>

                {/* Production Stream Configs */}
                <div style={{ marginTop: '20px', }}>
                  <h4 style={{ color: '#6ea8fe' }}>Production Stream Configurations</h4>
                  
                  {form.state.values.areaConfigsAttributes[0]?.productionStreamConfigsAttributes.map((_: any, streamIndex: number) => (
                    <form.Field 
                      key={streamIndex}
                      name={`areaConfigsAttributes[0].productionStreamConfigsAttributes[${streamIndex}]` as any}
                    >
                      {(field: any) => (
                        <div 
                          style={{ 
                            marginBottom: '20px', 
                            padding: '15px', 
                            backgroundColor: '#2a2510', 
                            borderRadius: '6px',
                            border: '1px solid #ffc107',
                            position: 'relative'
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h5 style={{ marginTop: 0, marginBottom: '15px', color: '#ffc107' }}>
                              Stream: {field.state.value?.stream || `Stream ${streamIndex + 1}`}
                            </h5>
                            <button
                              type="button"
                              onClick={() => removeProductionStream(streamIndex)}
                              style={{
                                padding: '5px 12px',
                                backgroundColor: '#dc3545',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontWeight: 'bold',
                                fontSize: '14px'
                              }}
                              title="Remove this stream"
                            >
                              ✕ Remove
                            </button>
                          </div>
                          
                          <form.Field 
                            name={`areaConfigsAttributes[0].productionStreamConfigsAttributes[${streamIndex}].modelType` as any}
                          >
                            {(modelField: any) => (
                              <div style={{ marginBottom: '15px' }}>
                                <label style={{ color: '#e0e0e0' }}>
                                  <strong>Model Type:</strong>
                                </label>
                                <select
                                  onChange={(e) => modelField.handleChange(e.target.value)}
                                  onBlur={modelField.handleBlur}
                                  value={modelField.state.value}
                                  style={{ 
                                    display: 'block', 
                                    marginTop: '5px', 
                                    padding: '8px', 
                                    width: '100%',
                                    border: '1px solid #444',
                                    borderRadius: '4px',
                                    backgroundColor: '#2d2d2d',
                                    color: '#e0e0e0',
                                    boxSizing: 'border-box'
                                  }}
                                >
                                  <option value="biased">Biased</option>
                                  <option value="unbiased">Unbiased</option>
                                  <option value="early_time">Early Time</option>
                                  <option value="ramp_up">Ramp Up</option>
                                </select>
                                {modelField.state.meta.isDirty && errors?.[`areaConfigsAttributes[0].productionStreamConfigsAttributes[${streamIndex}].modelType`] && (
                                  <p style={{ color: '#dc3545', margin: '5px 0 0 0', fontSize: '14px' }}>
                                    {errors[`areaConfigsAttributes[0].productionStreamConfigsAttributes[${streamIndex}].modelType`]}
                                  </p>
                                )}
                              </div>
                            )}
                          </form.Field>

                          <form.Field 
                            name={`areaConfigsAttributes[0].productionStreamConfigsAttributes[${streamIndex}].maxMonthsOnline` as any}
                          >
                            {(maxMonthsField: any) => {
                              // Check if this is a cross-field validation scenario (like demo-form.tsx line 149)
                              const stream = formValues.areaConfigsAttributes?.[0]?.productionStreamConfigsAttributes?.[streamIndex];
                              const modelTypeFieldPath = `areaConfigsAttributes[0].productionStreamConfigsAttributes[${streamIndex}].modelType`;
                              const modelTypeIsDirty = form.getFieldMeta(modelTypeFieldPath)?.isDirty;
                              
                              const errorKey = `areaConfigsAttributes[0].productionStreamConfigsAttributes[${streamIndex}].maxMonthsOnline`;
                              
                              // Show error if: field is dirty OR (dependent fields are dirty AND condition is met)
                              const shouldShowError = maxMonthsField.state.meta.isDirty || 
                                (earlyTimeCutoffIsDirty && stream?.modelType === 'early_time') ||
                                (modelTypeIsDirty && stream?.modelType === 'early_time');
                              
                              return (
                              <div style={{ marginBottom: '15px' }}>
                                <label style={{ color: '#e0e0e0' }}>
                                  <strong>Max Months Online:</strong>
                                </label>
                                <input
                                  type="number"
                                  onChange={(e) => maxMonthsField.handleChange(e.target.valueAsNumber)}
                                  onBlur={maxMonthsField.handleBlur}
                                  value={maxMonthsField.state.value}
                                  style={{ 
                                    display: 'block', 
                                    marginTop: '5px', 
                                    padding: '8px', 
                                    width: '100%',
                                    border: '1px solid #444',
                                    borderRadius: '4px',
                                    backgroundColor: '#2d2d2d',
                                    color: '#e0e0e0',
                                    boxSizing: 'border-box'
                                  }}
                                />
                                {/* Show error like demo-form: when field OR dependent fields are dirty */}
                                {shouldShowError && errors?.[errorKey] && (
                                  <p style={{ color: '#dc3545', margin: '5px 0 0 0', fontSize: '14px' }}>
                                    {errors[errorKey]}
                                  </p>
                                )}
                              </div>
                            )}}
                          </form.Field>

                          <form.Field 
                            name={`areaConfigsAttributes[0].productionStreamConfigsAttributes[${streamIndex}].alpha` as any}
                          >
                            {(alphaField: any) => (
                              <div style={{ marginBottom: '15px' }}>
                                <label style={{ color: '#e0e0e0' }}>
                                  <strong>Alpha:</strong>
                                </label>
                                <input
                                  type="number"
                                  step="0.1"
                                  onChange={(e) => alphaField.handleChange(e.target.valueAsNumber)}
                                  onBlur={alphaField.handleBlur}
                                  value={alphaField.state.value}
                                  style={{ 
                                    display: 'block', 
                                    marginTop: '5px', 
                                    padding: '8px', 
                                    width: '100%',
                                    border: '1px solid #444',
                                    borderRadius: '4px',
                                    backgroundColor: '#2d2d2d',
                                    color: '#e0e0e0',
                                    boxSizing: 'border-box'
                                  }}
                                />
                                {alphaField.state.meta.isDirty && errors?.[`areaConfigsAttributes[0].productionStreamConfigsAttributes[${streamIndex}].alpha`] && (
                                  <p style={{ color: '#dc3545', margin: '5px 0 0 0', fontSize: '14px' }}>
                                    {errors[`areaConfigsAttributes[0].productionStreamConfigsAttributes[${streamIndex}].alpha`]}
                                  </p>
                                )}
                              </div>
                            )}
                          </form.Field>
                        </div>
                      )}
                    </form.Field>
                  ))}
                  
                  {/* Add Stream Button */}
                  <button
                    type="button"
                    onClick={addProductionStream}
                    style={{
                      marginTop: '15px',
                      padding: '10px 20px',
                      backgroundColor: '#198754',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontWeight: 'bold',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <span style={{ fontSize: '18px' }}>+</span>
                    Add Production Stream
                  </button>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={!canSubmit}
                style={{ 
                  padding: '10px 20px', 
                  cursor: !canSubmit ? 'not-allowed' : 'pointer',
                  opacity: !canSubmit ? 0.5 : 1,
                  backgroundColor: canSubmit ? '#007bff' : '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '16px',
                  fontWeight: 'bold'
                }}
              >
                Submit
              </button>

              {/* Form State Debug Info */}
              <div style={{ 
                marginTop: '20px', 
                padding: '15px', 
                backgroundColor: '#1a2e1f', 
                borderRadius: '4px',
                border: '1px solid #198754'
              }}>
                <p style={{ margin: '5px 0', color: '#75b798' }}><strong>Form State:</strong></p>
                <p style={{ margin: '5px 0', color: '#75b798' }}>Valid: {isValid ? '✅' : '❌'}</p>
                <p style={{ margin: '5px 0', color: '#75b798' }}>Dirty: {isDirty ? '✅' : '❌'}</p>
                <p style={{ margin: '5px 0', color: '#75b798' }}>Can Submit: {canSubmit ? '✅' : '❌'}</p>
                <button
                  type="button"
                  onClick={() => {
                    console.log('Form Values:', form.state.values);
                    console.log('onChange Errors:', onChangeErrors);
                    console.log('onDynamic Errors:', onDynamicErrors);
                    console.log('Merged Errors:', errors);
                  }}
                  style={{
                    marginTop: '10px',
                    padding: '8px 16px',
                    backgroundColor: '#198754',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  Log Form Data to Console
                </button>
              </div>
            </form>
          );
        }}
      </form.Subscribe>
    </div>
  );
};
