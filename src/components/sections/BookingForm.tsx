'use client';

import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { AlertCircle, CheckCircle2, Info, RotateCcw } from 'lucide-react';
import {
  REPAIR_PROBLEMS,
  type PhoneBrand,
  type RepairProblem,
} from '@/data/repair-pricing';
import { useRepairFlow } from '@/components/providers/RepairFlowProvider';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';

interface FormValues {
  fullName: string;
  mobileNumber: string;
  deviceModel: string;
  repairProblem: RepairProblem | '';
  preferredDate: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  fullName: '',
  mobileNumber: '',
  deviceModel: '',
  repairProblem: '',
  preferredDate: '',
};

const emptySubscribe = () => () => {};

/**
 * Validates Indian mobile numbers:
 * Accepts 10-digit numbers starting 6-9, with optional +91 / 91 country code and spaces or hyphens.
 */
function isValidIndianMobile(input: string): boolean {
  const cleaned = input.replace(/[\s()-]/g, '');
  return /^(?:\+?91)?[6-9]\d{9}$/.test(cleaned);
}

function getLocalTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingForm() {
  const { subscribePrefill } = useRepairFlow();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<FormValues | null>(
    null
  );

  const minDate = useSyncExternalStore(
    emptySubscribe,
    getLocalTodayIso,
    () => ''
  );

  useEffect(() => {
    return subscribePrefill((problem: RepairProblem, brand?: PhoneBrand) => {
      setSubmittedSummary(null);
      setValues((prev) => ({
        ...prev,
        repairProblem: problem,
        deviceModel:
          brand && brand !== 'Other' && prev.deviceModel.trim() === ''
            ? `${brand} `
            : prev.deviceModel,
      }));
      setErrors((prev) => ({
        ...prev,
        repairProblem: undefined,
      }));
    });
  }, [subscribePrefill]);

  const validate = (draft: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (draft.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    if (!draft.mobileNumber.trim()) {
      nextErrors.mobileNumber = 'Please enter a 10-digit Indian mobile number.';
    } else if (!isValidIndianMobile(draft.mobileNumber)) {
      nextErrors.mobileNumber =
        'Enter a valid 10-digit Indian mobile number (optional +91 prefix).';
    }

    if (draft.deviceModel.trim().length < 2) {
      nextErrors.deviceModel =
        'Please specify your phone brand and model (e.g., Samsung Galaxy A54).';
    }

    if (!draft.repairProblem) {
      nextErrors.repairProblem = 'Please select the repair problem.';
    }

    if (!draft.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred repair date.';
    } else {
      const todayIso = minDate || getLocalTodayIso();
      if (draft.preferredDate < todayIso) {
        nextErrors.preferredDate = 'Preferred date cannot be in the past.';
      }
    }

    return nextErrors;
  };

  const handleFieldChange = <K extends keyof FormValues>(
    field: K,
    value: FormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    // Pure in-memory UI transition only: nothing is transmitted, logged, or stored.
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedSummary({ ...values });
    }, 300);
  };

  const handleResetToForm = () => {
    setSubmittedSummary(null);
    setValues(INITIAL_VALUES);
    setErrors({});
  };

  const inputBaseClass =
    'mt-2 w-full rounded-xl border bg-surface px-4 py-3 text-sm text-text placeholder:text-text-secondary/65 transition-colors focus:border-accent focus:outline-none';

  return (
    <section
      id="book-repair"
      aria-labelledby="book-repair-heading"
      className="bg-surface-elevated py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Book A Repair"
          title="Request a repair appointment"
          description="Try the demonstration booking workflow below. Validation runs locally in your browser without sending or saving any personal details."
          align="center"
          titleId="book-repair-heading"
        />

        <div
          data-reveal-block
          className="mt-8 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-8"
        >
          {/* Required Demo Notice */}
          <div
            role="note"
            className="mb-6 flex items-start gap-3 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-4 text-xs leading-relaxed text-text sm:text-sm"
          >
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-accent"
              aria-hidden="true"
            />
            <p>
              Concept demo only. Booking submissions are not sent to a real
              repair shop or stored anywhere.
            </p>
          </div>

          {submittedSummary ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-2xl border border-border-strong bg-bg p-6 text-center sm:p-8"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#BFDBFE] bg-[#EFF6FF] text-accent">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </div>

              <h3 className="mt-5 font-heading text-2xl font-bold text-text">
                Demo Booking Preview Complete
              </h3>

              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-text-secondary">
                Thank you,{' '}
                <span className="font-medium text-text">
                  {submittedSummary.fullName}
                </span>
                . Because this website is a Concept Demo, your entered details
                were <strong className="text-text">not transmitted or stored</strong>{' '}
                in any server, database, cookie, or browser storage.
              </p>

              <dl className="mx-auto mt-6 grid max-w-lg gap-3 rounded-xl border border-border bg-surface p-4 text-left text-xs shadow-2xs sm:grid-cols-2">
                <div>
                  <dt className="text-text-secondary">Device</dt>
                  <dd className="mt-0.5 font-medium text-text">
                    {submittedSummary.deviceModel}
                  </dd>
                </div>
                <div>
                  <dt className="text-text-secondary">Repair Problem</dt>
                  <dd className="mt-0.5 font-medium text-text">
                    {submittedSummary.repairProblem}
                  </dd>
                </div>
                <div>
                  <dt className="text-text-secondary">Preferred Date</dt>
                  <dd className="mt-0.5 font-medium text-text">
                    {submittedSummary.preferredDate}
                  </dd>
                </div>
                <div>
                  <dt className="text-text-secondary">Mobile Entered</dt>
                  <dd className="mt-0.5 font-medium text-text">
                    {submittedSummary.mobileNumber}
                  </dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={handleResetToForm}
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Return to Form
                </Button>
                <WhatsAppButton
                  label="Test WhatsApp CTA"
                  variant="outline"
                  size="md"
                />
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="booking-full-name"
                    className="block text-sm font-medium text-text"
                  >
                    Full name <span className="text-accent">*</span>
                  </label>
                  <input
                    id="booking-full-name"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="e.g., Aarav Sharma"
                    value={values.fullName}
                    onChange={(e) =>
                      handleFieldChange('fullName', e.target.value)
                    }
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? 'booking-full-name-error' : undefined
                    }
                    className={`${inputBaseClass} ${
                      errors.fullName
                        ? 'border-[#DC2626]'
                        : 'border-border-strong'
                    }`}
                  />
                  {errors.fullName ? (
                    <p
                      id="booking-full-name-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  ) : null}
                </div>

                {/* Mobile Number */}
                <div>
                  <label
                    htmlFor="booking-mobile"
                    className="block text-sm font-medium text-text"
                  >
                    Mobile number <span className="text-accent">*</span>
                  </label>
                  <input
                    id="booking-mobile"
                    name="mobileNumber"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    placeholder="e.g., +91 98765 43210"
                    value={values.mobileNumber}
                    onChange={(e) =>
                      handleFieldChange('mobileNumber', e.target.value)
                    }
                    aria-invalid={Boolean(errors.mobileNumber)}
                    aria-describedby={
                      errors.mobileNumber
                        ? 'booking-mobile-error'
                        : 'booking-mobile-hint'
                    }
                    className={`${inputBaseClass} ${
                      errors.mobileNumber
                        ? 'border-[#DC2626]'
                        : 'border-border-strong'
                    }`}
                  />
                  <p
                    id="booking-mobile-hint"
                    className="mt-1 text-[11px] text-text-secondary"
                  >
                    10-digit Indian mobile number with optional +91 code.
                  </p>
                  {errors.mobileNumber ? (
                    <p
                      id="booking-mobile-error"
                      role="alert"
                      className="mt-1 flex items-center gap-1.5 text-xs text-[#B91C1C]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.mobileNumber}</span>
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Phone Brand & Model */}
                <div>
                  <label
                    htmlFor="booking-device-model"
                    className="block text-sm font-medium text-text"
                  >
                    Phone brand and model <span className="text-accent">*</span>
                  </label>
                  <input
                    id="booking-device-model"
                    name="deviceModel"
                    type="text"
                    required
                    placeholder="e.g., OnePlus 11R / iPhone 14"
                    value={values.deviceModel}
                    onChange={(e) =>
                      handleFieldChange('deviceModel', e.target.value)
                    }
                    aria-invalid={Boolean(errors.deviceModel)}
                    aria-describedby={
                      errors.deviceModel
                        ? 'booking-device-model-error'
                        : undefined
                    }
                    className={`${inputBaseClass} ${
                      errors.deviceModel
                        ? 'border-[#DC2626]'
                        : 'border-border-strong'
                    }`}
                  />
                  {errors.deviceModel ? (
                    <p
                      id="booking-device-model-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.deviceModel}</span>
                    </p>
                  ) : null}
                </div>

                {/* Repair Problem */}
                <div>
                  <label
                    htmlFor="booking-problem"
                    className="block text-sm font-medium text-text"
                  >
                    Repair problem <span className="text-accent">*</span>
                  </label>
                  <select
                    id="booking-problem"
                    name="repairProblem"
                    required
                    value={values.repairProblem}
                    onChange={(e) =>
                      handleFieldChange(
                        'repairProblem',
                        e.target.value as RepairProblem | ''
                      )
                    }
                    aria-invalid={Boolean(errors.repairProblem)}
                    aria-describedby={
                      errors.repairProblem ? 'booking-problem-error' : undefined
                    }
                    className={`${inputBaseClass} ${
                      errors.repairProblem
                        ? 'border-[#DC2626]'
                        : 'border-border-strong'
                    }`}
                  >
                    <option value="">Select a repair problem</option>
                    {REPAIR_PROBLEMS.map((problem) => (
                      <option key={problem} value={problem}>
                        {problem}
                      </option>
                    ))}
                  </select>
                  {errors.repairProblem ? (
                    <p
                      id="booking-problem-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.repairProblem}</span>
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Preferred Repair Date */}
              <div className="sm:max-w-xs">
                <label
                  htmlFor="booking-date"
                  className="block text-sm font-medium text-text"
                >
                  Preferred repair date <span className="text-accent">*</span>
                </label>
                <input
                  id="booking-date"
                  name="preferredDate"
                  type="date"
                  required
                  min={minDate || undefined}
                  value={values.preferredDate}
                  onChange={(e) =>
                    handleFieldChange('preferredDate', e.target.value)
                  }
                  aria-invalid={Boolean(errors.preferredDate)}
                  aria-describedby={
                    errors.preferredDate ? 'booking-date-error' : undefined
                  }
                  className={`${inputBaseClass} ${
                    errors.preferredDate
                      ? 'border-[#DC2626]'
                      : 'border-border-strong'
                  }`}
                />
                {errors.preferredDate ? (
                  <p
                    id="booking-date-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.preferredDate}</span>
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto"
                  >
                    {isSubmitting
                      ? 'Validating Demo Request...'
                      : 'Submit Demo Booking'}
                  </Button>

                  <WhatsAppButton
                    label="WhatsApp Enquiry"
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto"
                  />
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
