import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { CalendarCheck, CheckCircle2, Clock, Loader2, RotateCcw } from 'lucide-react';
import { doctors, timeSlots } from '../data/clinic.js';

const inputClass =
  'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-ink placeholder:text-slate-400 outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15';
const labelClass = 'mb-1.5 block text-sm font-semibold text-navy';

function FieldError({ message }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 text-sm font-medium text-red-600">
      {message}
    </p>
  );
}

export default function AppointmentForm({ selectedDoctorId }) {
  const [submitted, setSubmitted] = useState(null);
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onBlur' });

  useEffect(() => {
    if (selectedDoctorId) {
      setValue('doctor', selectedDoctorId, { shouldValidate: true });
    }
  }, [selectedDoctorId, setValue]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const minDate = today.toISOString().split('T')[0];

  const onSubmit = async (data) => {
    // Demo only: simulate a submission round-trip. No data leaves the browser.
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setSubmitted(data);
  };

  const bookAnother = () => {
    setSubmitted(null);
    reset({ doctor: selectedDoctorId ?? '' });
  };

  if (submitted) {
    const doctor = doctors.find((d) => d.id === submitted.doctor);
    const prettyDate = new Date(`${submitted.date}T00:00:00`).toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-[1.75rem] bg-white p-8 text-center shadow-lift sm:p-12"
        role="status"
      >
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary/15 text-secondary">
          <CheckCircle2 className="h-9 w-9" aria-hidden />
        </span>
        <h3 className="mt-5 font-heading text-2xl font-bold text-navy">
          Thank you, {submitted.name.split(' ')[0]}!
        </h3>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-ink/85">
          Your appointment details are ready below. This is a demonstration
          form, so no appointment has been booked yet and the clinic has not
          received this request — live confirmation will be connected before
          launch.
        </p>
        <dl className="mx-auto mt-6 grid max-w-md gap-3 rounded-2xl bg-soft p-5 text-left text-sm sm:grid-cols-2">
          <div>
            <dt className="font-semibold text-navy">Doctor</dt>
            <dd>{doctor ? doctor.name : submitted.doctor}</dd>
          </div>
          <div>
            <dt className="font-semibold text-navy">Preferred time</dt>
            <dd className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden /> {submitted.time}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="font-semibold text-navy">Preferred date</dt>
            <dd>{prettyDate}</dd>
          </div>
          {submitted.reason && (
            <div className="sm:col-span-2">
              <dt className="font-semibold text-navy">Reason for visit</dt>
              <dd>{submitted.reason}</dd>
            </div>
          )}
        </dl>
        <button
          type="button"
          onClick={bookAnother}
          className="mt-7 inline-flex items-center gap-2 rounded-full border-2 border-primary/20 px-6 py-3 font-semibold text-primary transition hover:border-primary hover:bg-soft"
        >
          <RotateCcw className="h-[18px] w-[18px]" aria-hidden />
          Book Another Appointment
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-[1.75rem] bg-white p-6 shadow-lift sm:p-10"
      aria-label="Book an appointment"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="patientName" className={labelClass}>
            Patient Name <span aria-hidden className="text-red-500">*</span>
          </label>
          <input
            id="patientName"
            type="text"
            placeholder="e.g. Priya Sharma"
            autoComplete="name"
            className={inputClass}
            aria-invalid={!!errors.name}
            {...register('name', { required: 'Please enter the patient name.' })}
          />
          <FieldError message={errors.name?.message} />
        </div>

        <div>
          <label htmlFor="mobile" className={labelClass}>
            Mobile Number <span aria-hidden className="text-red-500">*</span>
          </label>
          <input
            id="mobile"
            type="tel"
            inputMode="tel"
            placeholder="10-digit mobile number"
            autoComplete="tel"
            maxLength={13}
            className={inputClass}
            aria-invalid={!!errors.mobile}
            {...register('mobile', {
              required: 'Please enter a mobile number.',
              pattern: {
                value: /^(\+91[\s-]?)?[6-9]\d{9}$/,
                message: 'Enter a valid 10-digit Indian mobile number.',
              },
            })}
          />
          <FieldError message={errors.mobile?.message} />
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email Address <span className="font-normal text-ink/60">(optional)</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            className={inputClass}
            aria-invalid={!!errors.email}
            {...register('email', {
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Please enter a valid email address.' },
            })}
          />
          <FieldError message={errors.email?.message} />
        </div>

        <div>
          <label htmlFor="doctor" className={labelClass}>
            Select Doctor <span aria-hidden className="text-red-500">*</span>
          </label>
          <select
            id="doctor"
            className={inputClass}
            defaultValue=""
            aria-invalid={!!errors.doctor}
            {...register('doctor', { required: 'Please select a doctor.' })}
          >
            <option value="" disabled>
              Choose a doctor
            </option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} — {d.qualifications.join(', ')}
              </option>
            ))}
            <option value="first-available">First available doctor</option>
          </select>
          <FieldError message={errors.doctor?.message} />
        </div>

        <div>
          <label htmlFor="date" className={labelClass}>
            Preferred Appointment Date <span aria-hidden className="text-red-500">*</span>
          </label>
          <input
            id="date"
            type="date"
            min={minDate}
            className={inputClass}
            aria-invalid={!!errors.date}
            {...register('date', {
              required: 'Please choose an appointment date.',
              validate: (v) =>
                new Date(`${v}T00:00:00`) >= today || 'Please choose a date that is not in the past.',
            })}
          />
          <FieldError message={errors.date?.message} />
        </div>

        <div>
          <label htmlFor="time" className={labelClass}>
            Preferred Time <span aria-hidden className="text-red-500">*</span>
          </label>
          <select
            id="time"
            className={inputClass}
            defaultValue=""
            aria-invalid={!!errors.time}
            {...register('time', { required: 'Please choose a preferred time.' })}
          >
            <option value="" disabled>
              Choose a time slot
            </option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          <FieldError message={errors.time?.message} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="reason" className={labelClass}>
            Reason for Visit
          </label>
          <textarea
            id="reason"
            rows={3}
            placeholder="Briefly describe your concern (optional)"
            className={`${inputClass} resize-none`}
            {...register('reason')}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-white shadow-soft transition hover:bg-navy disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
            Submitting…
          </>
        ) : (
          <>
            <CalendarCheck className="h-5 w-5" aria-hidden />
            Confirm Appointment Request
          </>
        )}
      </button>
      <p className="mt-3 text-xs leading-relaxed text-ink/60">
        Demonstration form — your details stay in your browser and the clinic
        will confirm your appointment directly once live booking is connected.
      </p>
    </form>
  );
}
