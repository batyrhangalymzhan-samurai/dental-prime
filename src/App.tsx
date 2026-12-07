import { useCallback, useMemo, useState } from 'react';
import { Menu, X, Phone, MapPin, Clock, Sparkles, ShieldCheck, Wallet, Cpu, Search, Instagram, MessageCircle, UserRound } from 'lucide-react';
import { clinic } from './config/clinic';
import { services, serviceCategories, type ServiceCategory } from './data/services';
import { doctors } from './data/doctors';
import AppointmentModal from './components/AppointmentModal';

const nav = [
  { id: 'services', label: 'Услуги' },
  { id: 'doctors', label: 'Врачи' },
  { id: 'pricing', label: 'Цены' },
  { id: 'about', label: 'О клинике' },
  { id: 'contacts', label: 'Контакты' },
];

const fmt = (n: number) => `${n.toLocaleString('ru-RU')} ₸`;

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [booking, setBooking] = useState({ open: false, doctor: '', service: '' });
  const [filter, setFilter] = useState<'Все' | ServiceCategory>('Все');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);

  const openBooking = useCallback((doctor = '', service = '') => setBooking({ open: true, doctor, service }), []);
  const closeBooking = useCallback(() => setBooking((b) => ({ ...b, open: false })), []);

  const filtered = useMemo(
    () =>
      services.filter(
        (s) => (filter === 'Все' || s.category === filter) && s.title.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [filter, query],
  );

  const phoneLink = clinic.phone ? `tel:${clinic.phone}` : undefined;

  return (
    <div className="min-h-screen overflow-x-hidden">
      <div className="bg-navy text-sm text-white/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2">
          <span className="flex items-center gap-2"><MapPin size={14} /> {clinic.city}</span>
          <span className="flex items-center gap-2"><Clock size={14} /> {clinic.hours}</span>
          <span className="flex items-center gap-4">
            <a href={clinic.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white" aria-label="Instagram"><Instagram size={16} /></a>
            {clinic.demoMode && <span className="text-xs text-white/60">Демо-режим</span>}
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <a href="#top" className="flex items-center gap-2 font-extrabold tracking-tight text-navy">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-white"><Sparkles size={18} /></span>
            {clinic.name}
          </a>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Основная навигация">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="text-sm font-medium text-ink/80 hover:text-accent">{n.label}</a>
            ))}
          </nav>
          <div className="hidden items-center gap-4 lg:flex">
            {clinic.phone && <a href={phoneLink} className="text-sm font-semibold text-navy">{clinic.phoneDisplay}</a>}
            <button onClick={() => openBooking()} className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent/90">Записаться на приём</button>
          </div>
          <button className="rounded-lg p-2 lg:hidden" onClick={() => setMenuOpen((v) => !v)} aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={menuOpen}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-line bg-white px-4 pb-6 pt-2 lg:hidden">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={() => setMenuOpen(false)} className="block border-b border-line py-3 font-medium">{n.label}</a>
            ))}
            <button onClick={() => { setMenuOpen(false); openBooking(); }} className="mt-4 w-full rounded-xl bg-accent py-3 font-semibold text-white">Записаться на приём</button>
          </div>
        )}
      </header>

      <main id="top">
        <section className="bg-surface">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 lg:grid-cols-2 lg:py-24">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">Современная стоматология в Алматы</p>
              <h1 className="text-4xl font-extrabold leading-tight text-navy sm:text-5xl lg:text-6xl">
                Здоровая улыбка начинается <span className="text-accent">с заботы</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted">Комплексное лечение зубов для всей семьи. Современные технологии, внимательные специалисты и комфорт на каждом этапе лечения.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => openBooking()} className="rounded-xl bg-accent px-6 py-3.5 font-semibold text-white transition hover:bg-accent/90">Записаться на приём</button>
                <a href="#services" className="rounded-xl border border-line bg-white px-6 py-3.5 font-semibold text-navy transition hover:border-navy">Смотреть услуги</a>
              </div>
              <ul className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  { icon: UserRound, t: 'Индивидуальный подход' },
                  { icon: Cpu, t: 'Современное оборудование' },
                  { icon: Wallet, t: 'Прозрачные цены' },
                ].map(({ icon: Icon, t }) => (
                  <li key={t} className="flex items-center gap-2 text-sm font-medium text-ink"><Icon size={18} className="text-accent" />{t}</li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <img
                src="/images/hero.svg"
                alt="Современный стоматологический кабинет DENTAL PRIME"
                className="aspect-[4/5] w-full rounded-3xl object-cover shadow-lg"
                loading="eager"
              />
              <div className="absolute -bottom-5 left-4 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-navy shadow-md">Комфортное лечение</div>
              <div className="absolute -right-3 top-8 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-navy shadow-md">Удобная онлайн-запись</div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Cpu, t: 'Современные технологии', d: 'Современное оборудование для диагностики и лечения.' },
              { icon: UserRound, t: 'Опытные специалисты', d: 'Врачи разных направлений в одной клинике.' },
              { icon: ShieldCheck, t: 'Индивидуальный план', d: 'План лечения обсуждается с вами до начала работ.' },
              { icon: Wallet, t: 'Прозрачная стоимость', d: 'Цены известны заранее, без неожиданностей.' },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="border-l-2 border-accent pl-5">
                <Icon size={24} className="mb-3 text-accent" />
                <h3 className="font-bold text-navy">{t}</h3>
                <p className="mt-1 text-sm text-muted">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="scroll-mt-24 bg-surface py-20">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">Всё для здоровья вашей улыбки</h2>
            <p className="mt-3 text-muted">Комплексная стоматологическая помощь для взрослых и детей. Все цены демонстрационные.</p>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist">
              {(['Все', ...serviceCategories] as const).map((c) => (
                <button
                  key={c}
                  role="tab"
                  aria-selected={filter === c}
                  onClick={() => setFilter(c)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${filter === c ? 'bg-navy text-white' : 'bg-white text-ink hover:bg-sky'}`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((s) => (
                <article key={s.id} className="flex flex-col rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <span className="text-xs font-semibold uppercase tracking-wide text-accent">{s.category}</span>
                  <h3 className="mt-2 text-lg font-bold text-navy">{s.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted">{s.description}</p>
                  <p className="mt-4 font-bold text-navy">от {fmt(s.price)}</p>
                  <div className="mt-4 flex gap-2">
                    <button onClick={() => setExpanded(expanded === s.id ? null : s.id)} className="flex-1 rounded-xl border border-line py-2.5 text-sm font-semibold hover:border-navy">Подробнее</button>
                    <button onClick={() => openBooking('', s.title)} className="flex-1 rounded-xl bg-accent py-2.5 text-sm font-semibold text-white hover:bg-accent/90">Записаться</button>
                  </div>
                  {expanded === s.id && (
                    <div className="mt-4 space-y-2 rounded-xl bg-sky p-4 text-sm text-ink">
                      <p><strong>Когда может потребоваться консультация:</strong> при дискомфорте или по плановому осмотру.</p>
                      <p><strong>Этапы визита:</strong> осмотр, обсуждение плана, лечение, рекомендации.</p>
                      <p className="text-muted">Окончательный план определяет врач после обследования.</p>
                    </div>
                  )}
                </article>
              ))}
              {filtered.length === 0 && <p className="text-muted">Услуги не найдены.</p>}
            </div>
          </div>
        </section>

        <section id="doctors" className="scroll-mt-24 py-20">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">Доверьте улыбку профессионалам</h2>
            <p className="mt-3 text-muted">Демонстрационные профили. Все имена и данные вымышленные.</p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {doctors.map((d) => (
                <article key={d.id} className="rounded-2xl border border-line p-6">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky text-lg font-bold text-accent">
                    {d.name.split(' ').map((w) => w[0]).join('')}
                  </div>
                  <h3 className="text-lg font-bold text-navy">{d.name}</h3>
                  <p className="text-sm font-medium text-accent">{d.specialty}</p>
                  <p className="mt-3 text-sm text-muted">{d.bio}</p>
                  <p className="mt-3 text-xs text-muted">График: {d.schedule}</p>
                  <div className="mt-5 flex gap-2">
                    <button onClick={() => setExpanded(expanded === d.id ? null : d.id)} className="flex-1 rounded-xl border border-line py-2.5 text-sm font-semibold hover:border-navy">Подробнее</button>
                    <button onClick={() => openBooking(d.name)} className="flex-1 rounded-xl bg-accent py-2.5 text-sm font-semibold text-white hover:bg-accent/90">К врачу</button>
                  </div>
                  {expanded === d.id && (
                    <div className="mt-4 space-y-1 rounded-xl bg-sky p-4 text-sm">
                      <p><strong>Образование:</strong> {d.education}</p>
                      <p><strong>Опыт:</strong> {d.experience}</p>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="scroll-mt-24 bg-surface py-20">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">Прозрачные цены без неожиданностей</h2>
            <div className="relative mt-8">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск по названию услуги"
                aria-label="Поиск по прайс-листу"
                className="w-full rounded-xl border border-line bg-white py-3.5 pl-11 pr-4 focus:border-accent focus:outline-none"
              />
            </div>
            <ul className="mt-6 divide-y divide-line overflow-hidden rounded-2xl bg-white">
              {services
                .filter((s) => s.title.toLowerCase().includes(query.trim().toLowerCase()))
                .map((s) => (
                  <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                    <span className="font-medium">{s.title}</span>
                    <div className="flex items-center gap-4">
                      <span className="font-bold text-navy">от {fmt(s.price)}</span>
                      <button onClick={() => openBooking('', s.title)} className="rounded-lg bg-sky px-3 py-1.5 text-sm font-semibold text-accent hover:bg-accent hover:text-white">Записаться</button>
                    </div>
                  </li>
                ))}
            </ul>
            <p className="mt-4 text-sm text-muted">Указанные цены являются ориентировочными. Окончательная стоимость лечения определяется после консультации специалиста.</p>
          </div>
        </section>

        <section id="about" className="scroll-mt-24 py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-2 lg:items-center">
            <img
              src="/images/clinic.svg"
              alt="Зона приёма в кабинете DENTAL PRIME"
              className="aspect-[4/3] w-full rounded-3xl object-cover"
              loading="lazy"
            />
            <div>
              <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">Стоматология, в которой вам комфортно</h2>
              <p className="mt-4 text-muted">Мы объясняем каждый этап лечения, обсуждаем стоимость заранее и уделяем внимание и детям, и взрослым.</p>
              <ul className="mt-6 space-y-3">
                {[
                  'Индивидуальный подход к каждому пациенту.',
                  'Современное диагностическое оборудование.',
                  'Понятное объяснение этапов лечения.',
                  'Внимательное отношение к детям и взрослым.',
                  'Предварительное обсуждение стоимости лечения.',
                ].map((t) => (
                  <li key={t} className="flex gap-3 text-ink"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{t}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mx-auto mt-20 max-w-7xl px-4">
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-navy p-10 text-white md:flex-row md:items-center">
              <div>
                <h2 className="text-3xl font-extrabold">Сделайте первый шаг к здоровой улыбке</h2>
                <p className="mt-3 max-w-xl text-white/70">Запишитесь на консультацию и обсудите со специалистом подходящие варианты лечения.</p>
              </div>
              <button onClick={() => openBooking()} className="rounded-xl bg-white px-6 py-3.5 font-semibold text-navy hover:bg-sky">Записаться на консультацию</button>
            </div>
          </div>
        </section>

        <section id="contacts" className="scroll-mt-24 bg-surface py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">Контакты</h2>
              <ul className="mt-8 space-y-4 text-ink">
                <li className="flex gap-3"><MapPin size={20} className="text-accent" /> {clinic.city}, {clinic.address}</li>
                <li className="flex gap-3"><Phone size={20} className="text-accent" /> {clinic.phoneDisplay}</li>
                <li className="flex gap-3"><Clock size={20} className="text-accent" /> {clinic.hours}</li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                {phoneLink ? (
                  <a href={phoneLink} className="rounded-xl border border-line bg-white px-5 py-3 font-semibold">Позвонить</a>
                ) : (
                  <span className="rounded-xl border border-dashed border-line px-5 py-3 text-sm text-muted">Телефон появится после настройки</span>
                )}
                <button onClick={() => openBooking()} className="rounded-xl bg-accent px-5 py-3 font-semibold text-white">Записаться</button>
              </div>
            </div>
            <div className="flex min-h-[320px] items-center justify-center rounded-3xl bg-white text-center text-muted shadow-sm">
              {clinic.mapUrl ? (
                <iframe title="Карта клиники" src={clinic.mapUrl} className="h-full min-h-[320px] w-full rounded-3xl" loading="lazy" />
              ) : (
                <p className="px-6">Карта появится после указания ссылки в src/config/clinic.ts</p>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-navy py-12 text-white/80">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-lg font-extrabold text-white">{clinic.name}</p>
            <p className="mt-2 text-sm">{clinic.slogan}</p>
          </div>
          <div>
            <p className="mb-3 font-semibold text-white">Навигация</p>
            <ul className="space-y-2 text-sm">
              {nav.map((n) => (
                <li key={n.id}><a href={`#${n.id}`} className="hover:text-white">{n.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 font-semibold text-white">Услуги</p>
            <ul className="space-y-2 text-sm">
              {services.slice(0, 4).map((s) => (
                <li key={s.id}>{s.title}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 font-semibold text-white">Контакты</p>
            <p className="text-sm">{clinic.phoneDisplay}</p>
            <p className="text-sm">{clinic.hours}</p>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-7xl flex-wrap justify-between gap-2 border-t border-white/10 px-4 pt-6 text-xs">
          <span>© {new Date().getFullYear()} {clinic.name}. Все права защищены.</span>
          <span>Демонстрационный проект: все данные вымышленные.</span>
        </div>
      </footer>

      <button
        onClick={() => openBooking()}
        aria-label="Написать в WhatsApp"
        className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105"
      >
        <MessageCircle size={26} />
      </button>

      <AppointmentModal open={booking.open} onClose={closeBooking} presetDoctor={booking.doctor} presetService={booking.service} />
    </div>
  );
}
