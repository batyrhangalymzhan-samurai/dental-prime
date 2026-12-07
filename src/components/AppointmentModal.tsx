import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { clinic, isWhatsAppConfigured } from '../config/clinic';
import { services } from '../data/services';
import { doctors } from '../data/doctors';

interface Props {
  open: boolean;
  onClose: () => void;
  presetDoctor?: string;
  presetService?: string;
}

const times: string[] = [];
for (let h = clinic.workStart; h < clinic.workEnd; h++) {
  times.push(`${String(h).padStart(2, '0')}:00`, `${String(h).padStart(2, '0')}:30`);
}

function formatPhone(raw: string): string {
  const d = raw.replace(/\D/g, '').replace(/^[78]/, '').slice(0, 10);
  let out = '+7';
  if (d.length > 0) out += ` (${d.slice(0, 3)}`;
  if (d.length >= 3) out += ')';
  if (d.length > 3) out += ` ${d.slice(3, 6)}`;
  if (d.length > 6) out += `-${d.slice(6, 8)}`;
  if (d.length > 8) out += `-${d.slice(8, 10)}`;
  return out;
}

const today = () => new Date().toLocaleDateString('en-CA');

export default function AppointmentModal({ open, onClose, presetDoctor = '', presetService = '' }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(presetService);
  const [doctor, setDoctor] = useState(presetDoctor);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    setService(presetService);
    setDoctor(presetDoctor);
    setSubmitted(false);
    setErrors({});
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, presetDoctor, presetService, onClose]);

  if (!open) return null;

  const validate = () => {
    const e: Record<string, string> = {};
    const digits = phone.replace(/\D/g, '');
    if (name.trim().length < 2) e.name = 'Введите имя';
    if (digits.length !== 11) e.phone = 'Введите номер полностью';
    if (!service) e.service = 'Выберите услугу';
    if (!date) e.date = 'Выберите дату';
    else if (date < today()) e.date = 'Нельзя выбрать прошедшую дату';
    else if (new Date(date + 'T00:00:00').getDay() === 0) e.date = 'Клиника не работает по воскресеньям';
    if (!time) e.time = 'Выберите время';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const message = [
    'Здравствуйте! Хочу записаться на приём в стоматологию DENTAL PRIME.',
    '',
    `Имя: ${name.trim()}`,
    `Телефон: ${phone}`,
    `Услуга: ${service}`,
    `Врач: ${doctor || 'Любой свободный врач'}`,
    `Предпочтительная дата: ${date}`,
    `Предпочтительное время: ${time}`,
    '',
    'Подскажите, пожалуйста, есть ли свободное время?',
  ].join('\n');

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    if (isWhatsAppConfigured) {
      window.open(`https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    }
  };

  const field = 'w-full rounded-xl border border-line px-4 py-3 text-base focus:border-accent focus:outline-none';
  const err = (k: string) => (errors[k] ? <p className="mt-1 text-sm text-red-600">{errors[k]}</p> : null);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-navy/50 sm:items-center sm:p-4" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="booking-title">
      <div className="max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white p-6 shadow-xl sm:max-w-lg sm:rounded-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-5 flex items-start justify-between">
          <div>
            <h2 id="booking-title" className="text-2xl font-extrabold text-navy">Запись на приём</h2>
            {!isWhatsAppConfigured && (
              <span className="mt-1 inline-block rounded-full bg-sky px-3 py-1 text-xs font-semibold text-accent">Демонстрационный режим</span>
            )}
          </div>
          <button type="button" onClick={onClose} aria-label="Закрыть" className="rounded-lg p-2 hover:bg-surface">
            <X size={22} />
          </button>
        </div>

        {submitted ? (
          <div className="space-y-4">
            <p className="text-muted">Запрос сформирован. Запись считается заявкой, пока администратор клиники её не подтвердит.</p>
            <pre className="whitespace-pre-wrap rounded-xl bg-surface p-4 text-sm text-ink">{message}</pre>
            <button type="button" onClick={onClose} className="w-full rounded-xl bg-navy py-3 font-semibold text-white hover:bg-navy/90">Закрыть</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium" htmlFor="f-name">Имя</label>
              <input id="f-name" className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" />
              {err('name')}
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium" htmlFor="f-phone">Телефон</label>
              <input id="f-phone" className={field} inputMode="tel" value={phone} placeholder="+7 (___) ___-__-__" onChange={(e) => setPhone(formatPhone(e.target.value))} autoComplete="tel" />
              {err('phone')}
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium" htmlFor="f-service">Услуга</label>
              <select id="f-service" className={field} value={service} onChange={(e) => setService(e.target.value)}>
                <option value="">Выберите услугу</option>
                {services.map((s) => (
                  <option key={s.id} value={s.title}>{s.title}</option>
                ))}
              </select>
              {err('service')}
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium" htmlFor="f-doctor">Врач</label>
              <select id="f-doctor" className={field} value={doctor} onChange={(e) => setDoctor(e.target.value)}>
                <option value="">Любой свободный врач</option>
                {doctors.map((d) => (
                  <option key={d.id} value={d.name}>{d.name}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-sm font-medium" htmlFor="f-date">Дата</label>
                <input id="f-date" type="date" min={today()} className={field} value={date} onChange={(e) => setDate(e.target.value)} />
                {err('date')}
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium" htmlFor="f-time">Время</label>
                <select id="f-time" className={field} value={time} onChange={(e) => setTime(e.target.value)}>
                  <option value="">Выберите</option>
                  {times.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                {err('time')}
              </div>
            </div>
            <p className="text-xs text-muted">Данные нужны только для связи по заявке. ИИН и медицинские документы не запрашиваются.</p>
            {!isWhatsAppConfigured && (
              <div className="rounded-xl bg-surface p-4">
                <p className="mb-2 text-xs font-semibold text-muted">Предпросмотр сообщения</p>
                <pre className="whitespace-pre-wrap text-sm">{message}</pre>
              </div>
            )}
            <button type="submit" className="w-full rounded-xl bg-accent py-3 font-semibold text-white transition hover:bg-accent/90">
              {isWhatsAppConfigured ? 'Продолжить в WhatsApp' : 'Показать предпросмотр'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
