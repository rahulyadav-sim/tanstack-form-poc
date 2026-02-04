import { useForm } from "@tanstack/react-form";

// ✅ Centralized validation logic - all in one place!
const validateForm = (values: { age: number; name: string; email: string }) => {
  const errors: Record<string, string> = {};

  // Age validation
  if (values.age > 10) {
    errors.age = 'Age must be less than or equal to 10';
  }
  if (values.age < 0) {
    errors.age = 'Age must be positive';
  }
  if(!values.age) {
    errors.age = 'Age is required';
  }

  // Name validation
  if (!values.name || values.name.trim().length === 0) {
    errors.name = 'Name is required';
  }

  // Email validation
  if (!values.email || values.email.trim().length === 0) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Invalid email format';
  }

  return Object.keys(errors).length > 0 ? errors : undefined;
};

const validateFormCrossField = (values: { age: number; name: string; email: string }) => {
  const errors: Record<string, string> = {};

  if(values.name && (values.name.trim() === 'hello')) {
    errors.email = 'Name must not be hello';
  }
  return Object.keys(errors).length > 0 ? errors : undefined;
};

export const DemoForm = () => {
  const form = useForm({
    defaultValues: {
      age: 0,
      name: '',
      email: '',
    },
    validators: {
      onChange: ({ value }) => validateForm(value),
      onDynamic: ({ value }) => validateFormCrossField(value),
    },
  });

  return (
    <div style={{ padding: '20px', maxWidth: '500px' }}>
      <h2>Demo: Centralized Validation</h2>
      
      {/* Subscribe to form state to get reactive error updates */}
      <form.Subscribe
        selector={(state) => ({
          onChangeErrors: state.errorMap?.onChange as Record<string, string> | undefined,
          onDynamicErrors: state.errorMap?.onDynamic as Record<string, string> | undefined,
          nameIsDirty: state.fieldMeta.name?.isDirty,
          emailIsDirty: state.fieldMeta.email?.isDirty,
          ageIsDirty: state.fieldMeta.age?.isDirty,
          isValid: state.isValid,
          isDirty: state.isDirty,
        })}
      >
        {({ onChangeErrors, onDynamicErrors, nameIsDirty, emailIsDirty, ageIsDirty, isValid, isDirty }) => {
          // Merge onChange and onDynamic errors for age and name fields
          const formErrors = { ...onChangeErrors, ...onDynamicErrors };
          // Get form values to check for cross-field validation
          const formValues = form.state.values;
          
          // Button should only be enabled when form has been changed (dirty) AND is valid
          const canSubmit = isDirty && isValid;
          
          return (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              form.handleSubmit();
            }}
          >
            {/* Age Field */}
            <form.Field name="age">
              {(field) => (
                <div style={{ marginBottom: '20px' }}>
                  <label>
                    <strong>Age:</strong>
                  </label>
                  <input
                    type="number"
                    onChange={(e) => field.handleChange(e.target.valueAsNumber)}
                    onBlur={field.handleBlur}
                    value={field.state.value}
                    style={{ display: 'block', marginTop: '5px', padding: '8px', width: '100%' }}
                  />
                  {ageIsDirty && formErrors?.age && (
                    <p style={{ color: 'red', margin: '5px 0 0 0' }}>
                      {formErrors.age}
                    </p>
                  )}
                </div>
              )}
            </form.Field>

            {/* Name Field */}
            <form.Field name="name">
              {(field) => (
                <div style={{ marginBottom: '20px' }}>
                  <label>
                    <strong>Name:</strong>
                  </label>
                  <input
                    type="text"
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    value={field.state.value}
                    style={{ display: 'block', marginTop: '5px', padding: '8px', width: '100%' }}
                  />
                  {nameIsDirty && formErrors?.name && (
                    <p style={{ color: 'red', margin: '5px 0 0 0' }}>
                      {formErrors.name}
                    </p>
                  )}
                </div>
              )}
            </form.Field>

            {/* Email Field */}
            <form.Field name="email">
              {(field) => (
                <div style={{ marginBottom: '20px' }}>
                  <label>
                    <strong>Email:</strong>
                  </label>
                  <input
                    type="text"
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    value={field.state.value}
                    style={{ display: 'block', marginTop: '5px', padding: '8px', width: '100%' }}
                  />
                  {/* Show error if email field is dirty, OR if this is a cross-field error triggered by name="hello" */}
                  {(emailIsDirty || (nameIsDirty && formValues.name.trim() === 'hello')) && 
                   (onChangeErrors?.email || onDynamicErrors?.email) && (
                    <p style={{ color: 'red', margin: '5px 0 0 0' }}>
                      {onChangeErrors?.email || onDynamicErrors?.email}
                    </p>
                  )}
                </div>
              )}
            </form.Field>

            <button 
              type="submit" 
              disabled={!canSubmit}
              style={{ 
                padding: '10px 20px', 
                cursor: !canSubmit ? 'not-allowed' : 'pointer',
                opacity: !canSubmit ? 0.5 : 1
              }}
            >
              Submit
            </button>
          </form>
        )}}
      </form.Subscribe>
    </div>
  );
};