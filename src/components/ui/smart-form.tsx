"use client";

import { useState, useEffect, useRef } from "react";
import { Check, X, AlertCircle, Eye, EyeOff, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ValidationRule {
  type: 'required' | 'email' | 'minLength' | 'maxLength' | 'pattern' | 'custom';
  value?: any;
  message: string;
  validate?: (value: any) => boolean;
}

interface FormFieldProps {
  label: string;
  name: string;
  type?: 'text' | 'email' | 'password' | 'tel' | 'url' | 'number' | 'textarea' | 'select';
  value: string | number;
  onChange: (value: string | number) => void;
  onBlur?: () => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  validationRules?: ValidationRule[];
  suggestions?: string[];
  autoComplete?: string;
  maxLength?: number;
  minLength?: number;
  pattern?: string;
  error?: string;
  hint?: string;
  icon?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

export function SmartFormField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  required = false,
  disabled = false,
  className,
  validationRules = [],
  suggestions = [],
  autoComplete,
  maxLength,
  minLength,
  pattern,
  error,
  hint,
  icon,
  size = 'md'
}: FormFieldProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [internalError, setInternalError] = useState("");
  const [isValid, setIsValid] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState<string[]>([]);
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(null);

  // Combine validation rules
  const allRules: ValidationRule[] = [
    ...(required ? [{ type: 'required' as const, message: `${label} is required` }] : []),
    ...(validationRules || []),
    ...(maxLength ? [{ type: 'maxLength' as const, value: maxLength, message: `${label} must be at most ${maxLength} characters` }] : []),
    ...(minLength ? [{ type: 'minLength' as const, value: minLength, message: `${label} must be at least ${minLength} characters` }] : []),
    ...(pattern ? [{ type: 'pattern' as const, value: pattern, message: `${label} format is invalid` }] : []),
  ];

  // Validate field
  const validateField = (inputValue: string | number) => {
    const stringValue = String(inputValue);

    for (const rule of allRules) {
      let isValid = true;

      switch (rule.type) {
        case 'required':
          isValid = stringValue.trim().length > 0;
          break;
        case 'email':
          isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(stringValue);
          break;
        case 'minLength':
          isValid = stringValue.length >= rule.value;
          break;
        case 'maxLength':
          isValid = stringValue.length <= rule.value;
          break;
        case 'pattern':
          isValid = new RegExp(rule.value).test(stringValue);
          break;
        case 'custom':
          isValid = rule.validate?.(stringValue) ?? true;
          break;
      }

      if (!isValid) {
        setInternalError(rule.message);
        setIsValid(false);
        return false;
      }
    }

    setInternalError("");
    setIsValid(stringValue.length > 0);
    return true;
  };

  // Filter suggestions based on input
  useEffect(() => {
    if (suggestions.length > 0 && isFocused && String(value).length > 0) {
      const filtered = suggestions.filter(suggestion =>
        suggestion.toLowerCase().includes(String(value).toLowerCase())
      );
      setFilteredSuggestions(filtered);
      setShowSuggestions(filtered.length > 0);
    } else {
      setShowSuggestions(false);
    }
  }, [value, suggestions, isFocused]);

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const newValue = type === 'number' ? Number(e.target.value) : e.target.value;
    onChange(newValue);
    validateField(newValue);
  };

  // Handle focus
  const handleFocus = () => {
    setIsFocused(true);
    if (suggestions.length > 0 && String(value).length > 0) {
      setShowSuggestions(true);
    }
  };

  // Handle blur
  const handleBlur = () => {
    setIsFocused(false);
    setShowSuggestions(false);
    setSelectedSuggestionIndex(-1);
    validateField(value);
    onBlur?.();
  };

  // Handle suggestion selection
  const handleSuggestionClick = (suggestion: string) => {
    onChange(suggestion);
    setShowSuggestions(false);
    setSelectedSuggestionIndex(-1);
    inputRef.current?.focus();
  };

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showSuggestions) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedSuggestionIndex(prev =>
          prev < filteredSuggestions.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedSuggestionIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedSuggestionIndex >= 0) {
          handleSuggestionClick(filteredSuggestions[selectedSuggestionIndex]);
        }
        break;
      case 'Escape':
        setShowSuggestions(false);
        setSelectedSuggestionIndex(-1);
        break;
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'px-3 py-2 text-sm';
      case 'lg':
        return 'px-6 py-4 text-lg';
      default:
        return 'px-4 py-3';
    }
  };

  const getInputClasses = () => {
    const baseClasses = cn(
      'flex-1 bg-transparent border-0 outline-none',
      'text-foreground placeholder:text-muted-foreground',
      'transition-colors duration-200',
      disabled && 'cursor-not-allowed opacity-50'
    );

    if (type === 'textarea') {
      return cn(baseClasses, 'resize-none');
    }

    return baseClasses;
  };

  const displayError = error || internalError;
  const isError = displayError.length > 0;

  return (
    <div className={cn('relative', className)}>
      {/* Label */}
      <label
        htmlFor={name}
        className={cn(
          'block text-sm font-medium text-foreground mb-2',
          disabled && 'opacity-50'
        )}
      >
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </label>

      {/* Input container */}
      <div className={cn(
        'relative flex items-center border rounded-lg transition-all duration-200',
        'focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2',
        isError
          ? 'border-destructive focus-within:ring-destructive'
          : 'border-border hover:border-border/80',
        disabled && 'opacity-50 cursor-not-allowed',
        getSizeClasses()
      )}>
        {/* Icon */}
        {icon && (
          <div className="flex-shrink-0 ml-3 text-muted-foreground">
            {icon}
          </div>
        )}

        {/* Input */}
        {type === 'textarea' ? (
          <textarea
            ref={inputRef as React.RefObject<HTMLTextAreaElement>}
            id={name}
            name={name}
            value={value}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            autoComplete={autoComplete}
            maxLength={maxLength}
            className={getInputClasses()}
            rows={4}
          />
        ) : type === 'select' ? (
          <select
            ref={inputRef as React.RefObject<HTMLSelectElement>}
            id={name}
            name={name}
            value={value}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            disabled={disabled}
            className={getInputClasses()}
          >
            <option value="">{placeholder || `Select ${label.toLowerCase()}`}</option>
            {suggestions.map((option, index) => (
              <option key={index} value={option}>
                {option}
              </option>
            ))}
          </select>
        ) : (
          <input
            ref={inputRef as React.RefObject<HTMLInputElement>}
            id={name}
            name={name}
            type={type === 'password' && showPassword ? 'text' : type}
            value={value}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            autoComplete={autoComplete}
            maxLength={maxLength}
            className={getInputClasses()}
          />
        )}

        {/* Password toggle */}
        {type === 'password' && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="flex-shrink-0 mr-3 p-1 rounded-md hover:bg-muted transition-colors"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4 text-muted-foreground" />
            ) : (
              <Eye className="h-4 w-4 text-muted-foreground" />
            )}
          </button>
        )}

        {/* Validation status */}
        <div className="flex-shrink-0 mr-3 flex items-center gap-2">
          {isValid && (
            <Check className="h-4 w-4 text-green-500" />
          )}
          {isError && (
            <AlertCircle className="h-4 w-4 text-destructive" />
          )}
        </div>
      </div>

      {/* Suggestions dropdown */}
      {showSuggestions && filteredSuggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-background border border-border rounded-lg shadow-lg z-50 max-h-48 overflow-y-auto">
          {filteredSuggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className={cn(
                'w-full px-4 py-2 text-left transition-colors',
                'hover:bg-muted focus:bg-muted focus:outline-none',
                selectedSuggestionIndex === index && 'bg-muted'
              )}
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}

      {/* Error message */}
      {isError && (
        <p className="mt-2 text-sm text-destructive flex items-center gap-1">
          <AlertCircle className="h-4 w-4" />
          {displayError}
        </p>
      )}

      {/* Hint */}
      {hint && !isError && (
        <p className="mt-2 text-sm text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  );
}

// Multi-step form component
interface Step {
  id: string;
  title: string;
  description?: string;
  fields: Omit<FormFieldProps, 'onChange' | 'onBlur'>[];
  validationRules?: {
    [fieldName: string]: ValidationRule[];
  };
}

interface MultiStepFormProps {
  steps: Step[];
  onSubmit: (data: Record<string, any>) => void | Promise<void>;
  onStepChange?: (stepIndex: number, isValid: boolean) => void;
  className?: string;
  submitLabel?: string;
  loading?: boolean;
}

export function MultiStepForm({
  steps,
  onSubmit,
  onStepChange,
  className,
  submitLabel = "Submit",
  loading = false
}: MultiStepFormProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Validate current step
  const validateStep = (stepIndex: number) => {
    const step = steps[stepIndex];
    const stepErrors: Record<string, string> = {};

    step.fields.forEach(field => {
      const value = formData[field.name];
      const rules = [
        ...(field.required ? [{ type: 'required' as const, message: `${field.label} is required` }] : []),
        ...(field.validationRules || []),
      ];

      for (const rule of rules) {
        let isValid = true;

        switch (rule.type) {
          case 'required':
            isValid = String(value || '').trim().length > 0;
            break;
          case 'email':
            isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || ''));
            break;
          case 'minLength':
            isValid = String(value || '').length >= rule.value;
            break;
          case 'maxLength':
            isValid = String(value || '').length <= rule.value;
            break;
          case 'pattern':
            isValid = new RegExp(rule.value).test(String(value || ''));
            break;
        }

        if (!isValid) {
          stepErrors[field.name] = rule.message;
          break;
        }
      }
    });

    setErrors(prev => ({ ...prev, ...stepErrors }));
    return Object.keys(stepErrors).length === 0;
  };

  // Handle field change
  const handleFieldChange = (name: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Handle field blur
  const handleFieldBlur = (name: string) => {
    setTouched(prev => ({ ...prev, [name]: true }));
  };

  // Navigate to next step
  const nextStep = () => {
    if (validateStep(currentStep)) {
      const nextStepIndex = currentStep + 1;
      setCurrentStep(nextStepIndex);
      onStepChange?.(nextStepIndex, true);
    }
  };

  // Navigate to previous step
  const prevStep = () => {
    const prevStepIndex = currentStep - 1;
    setCurrentStep(prevStepIndex);
    onStepChange?.(prevStepIndex, true);
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep(currentStep) && !loading) {
      await onSubmit(formData);
    }
  };

  const currentStepData = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;
  const isFirstStep = currentStep === 0;

  return (
    <form onSubmit={handleSubmit} className={cn('space-y-6', className)}>
      {/* Progress indicator */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className={cn(
                'flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium transition-colors',
                index < currentStep
                  ? 'bg-primary text-primary-foreground'
                  : index === currentStep
                  ? 'bg-primary/20 text-primary border-2 border-primary'
                  : 'bg-muted text-muted-foreground'
              )}>
                {index < currentStep ? '✓' : index + 1}
              </div>
              {index < steps.length - 1 && (
                <div className={cn(
                  'w-12 h-0.5 mx-4 transition-colors',
                  index < currentStep ? 'bg-primary' : 'bg-muted'
                )} />
              )}
            </div>
          ))}
        </div>
        <span className="text-sm text-muted-foreground">
          Step {currentStep + 1} of {steps.length}
        </span>
      </div>

      {/* Step content */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold">{currentStepData.title}</h3>
          {currentStepData.description && (
            <p className="text-muted-foreground mt-1">{currentStepData.description}</p>
          )}
        </div>

        {currentStepData.fields.map(field => (
          <SmartFormField
            key={field.name}
            {...field}
            value={formData[field.name] || ''}
            onChange={(value) => handleFieldChange(field.name, value)}
            onBlur={() => handleFieldBlur(field.name)}
            error={touched[field.name] ? errors[field.name] : undefined}
          />
        ))}
      </div>

      {/* Navigation buttons */}
      <div className="flex justify-between pt-4">
        <button
          type="button"
          onClick={prevStep}
          disabled={isFirstStep}
          className={cn(
            'px-4 py-2 rounded-lg font-medium transition-colors',
            isFirstStep
              ? 'opacity-50 cursor-not-allowed'
              : 'hover:bg-muted'
          )}
        >
          Previous
        </button>

        {isLastStep ? (
          <button
            type="submit"
            disabled={loading}
            className={cn(
              'px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium',
              'hover:bg-primary/90 transition-colors',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              'flex items-center gap-2'
            )}
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {submitLabel}
          </button>
        ) : (
          <button
            type="button"
            onClick={nextStep}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Next
          </button>
        )}
      </div>
    </form>
  );
}