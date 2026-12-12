'use client'

import { useEffect, useRef, useState } from 'react'

const prompts = [['⚡','Рынок энергии в ЕС','Что показывает Eurostat о рынке возобновляемой энергии в ЕС?'],['💼','Бизнес в Казахстане','Как зарегистрировать ИП в Казахстане по данным официальных источников?'],['🤖','Тренды в AI','Какие тренды описывает последний Stanford AI Index?']]
const icons = { shield:'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z M9 12l2 2 4-4', search:'M21 21l-5-5 M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0z', arrow:'M5 12h14m-7-7 7 7-7 7', globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z M2 12h20 M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20', pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0z', book:'M3 4h6l3 2 3-2h6v15h-6l-3 2-3-2H3z M12 6v15', spark:'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z', layers:'m2 8 10-5 10 5-10 5z M2 12l10 5 10-5 M2 16l10 5 10-5' }
function Icon({ name, size = 20 }: { name: keyof typeof icons; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]} /></svg>
}

const places: Record<string, [string, string[]]> = { 'Азербайджан':['🇦🇿',['Баку','Сумгайыт','Гянджа']], 'Казахстан':['🇰🇿',['Астана','Алматы','Шымкент']], 'Россия':['🇷🇺',['Москва','Санкт-Петербург','Казань']], 'Турция':['🇹🇷',['Стамбул','Анкара','Измир']], 'Германия':['🇩🇪',['Берлин','Мюнхен','Гамбург']], 'США':['🇺🇸',['Вашингтон','Нью-Йорк','Лос-Анджелес']] }
const select = 'min-h-11 min-w-0 flex-1 cursor-pointer rounded-xl border border-[#E2E8F0] bg-white px-3 text-sm font-medium disabled:cursor-default disabled:text-slate-400'
const headline = 'которым можно доверять.'
type Result = { answer: string; sources: { id: number; title: string; url: string }[] }
export default function HomePage() {
  const [length, setLength] = useState(headline.length)
  const [query, setQuery] = useState('')
  const [country, setCountry] = useState('')
  const [city, setCity] = useState('')
  const [asked, setAsked] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<Result>()
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let count = 0
    setLength(0)
    const timer = window.setInterval(() => {
      setLength(++count)
      if (count >= headline.length) window.clearInterval(timer)
    }, 65)
    return () => window.clearInterval(timer)
  }, [])
  async function search(value: string) {
    const clean = value.trim()
    if (!clean || busy) return
    setQuery(clean); setAsked(clean); setBusy(true); setError(''); setResult(undefined)
    try {
      const response = await fetch('/api/verifind', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ query: clean, country, city }) })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Поиск временно недоступен.')
      setResult(data)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Не удалось выполнить поиск.')
    } finally { setBusy(false) }
  }
  const pro = () => dialog.current?.showModal()
  return <div className="flex min-h-screen flex-col bg-[#F8FAFC] font-sans text-[#0F172A] [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-4 [&_:focus-visible]:outline-teal-700">
    <header className="border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 sm:px-10">
        <a href="/" className="flex min-h-11 items-center gap-2.5 text-[23px] font-bold tracking-tight"><span className="rounded-xl bg-teal-700 p-2 text-white"><Icon name="shield" /></span>Veri<span className="-ml-2.5 text-teal-700">Find</span></a>
        <button onClick={pro} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-4 text-sm font-semibold text-teal-800"><Icon name="spark" size={16} /> VeriFind Pro</button>
      </div>
    </header>
    <main className="relative isolate flex-1 px-5 pb-16 pt-16 sm:pt-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[390px] bg-[radial-gradient(ellipse_at_top,#e4f4ef,transparent_70%)]"><div className="h-full bg-[radial-gradient(#94b8b3_1px,transparent_1px)] bg-[size:22px_22px] opacity-25 [mask-image:linear-gradient(black,transparent)]" /></div>
      <div className="mx-auto max-w-[780px]">
        <section className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-teal-800"><Icon name="shield" size={16} /> Verified Sources Only</div>
          <h1 className="mt-6 text-[clamp(1.9rem,6.7vw,4rem)] leading-[1.08] font-bold tracking-[-0.055em]">Ответы,<span className="relative block text-teal-700"><span className="invisible" aria-hidden="true">{headline}▏</span><span className="sr-only">{headline}</span><span aria-hidden="true" className="absolute inset-0">{headline.slice(0,length)}<span className="inline-block w-[0.065em] translate-y-[0.08em] bg-[#0D9488] align-baseline motion-safe:animate-[verifind-blink_1s_step-end_5] motion-reduce:hidden h-[0.86em] ml-[0.08em]" /></span></span></h1>
          <p className="mx-auto mt-5 max-w-[460px] text-base leading-7 text-slate-600 sm:text-lg">AI-поиск с опорой на авторитетные источники. Спросите о чём угодно и проверьте ответ по ссылкам.</p>
        </section>
        <form onSubmit={event => { event.preventDefault(); void search(query) }} className="mt-9 flex items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-2.5 pl-4 shadow-[0_8px_28px_#0f172a0a]">
          <span className="text-teal-700"><Icon name="search" /></span>
          <input aria-label="Поисковый запрос" placeholder="Задайте вопрос VeriFind..." value={query} maxLength={400} onChange={event => setQuery(event.target.value)} className="min-h-11 min-w-0 flex-1 rounded-md text-base placeholder:text-slate-500" />
          <button aria-label="Искать" disabled={busy || !query.trim()} className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-teal-700 px-3.5 text-sm font-semibold text-white disabled:cursor-default disabled:bg-teal-800"><span className="hidden sm:inline">Искать</span><Icon name="arrow" size={17} /></button>
        </form>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <select aria-label="Страна" value={country} onChange={event => { setCountry(event.target.value); setCity('') }} className={select}>
            <option value="">🌍 Все страны</option>
            {Object.entries(places).map(([name,[flag]]) => <option key={name} value={name}>{flag} {name}</option>)}
          </select>
          <select aria-label="Город" value={city} disabled={!country} onChange={event => setCity(event.target.value)} className={select}>
            <option value="">🏙️ Все города</option>
            {places[country]?.[1].map(name => <option key={name} value={name}>{name}</option>)}
          </select>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <span className="mr-1 text-sm font-medium text-slate-600">Попробуйте:</span>
          {prompts.map(([icon,label,value]) => <button key={label} disabled={busy} onClick={() => void search(value)} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-3 text-sm font-medium hover:border-teal-400"><span className="text-teal-700">{icon}</span>{label}</button>)}
        </div>
        {(busy || error || result) && <section aria-busy={busy} className="mt-8 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-7">
          <h2 className="text-xl font-semibold">{asked}</h2>
          {busy && <p role="status" className="mt-3 text-slate-600">Ищем источники и готовим ответ…</p>}
          {error && <p role="alert" className="mt-3 text-red-800">{error}</p>}
          {result && <><p className="mt-4 whitespace-pre-wrap break-words leading-7">{result.answer.split(/(\[\d+\])/g).map((part,i) => { const source = result.sources.find(item => `[${item.id}]` === part); return source ? <a key={i} className="inline-block px-1 text-teal-800 underline" href={source.url} target="_blank" rel="noreferrer">{part}</a> : part })}</p>{result.sources.length > 0 && <><h3 className="mt-5 font-semibold">Источники</h3><ul className="mt-2">{result.sources.map(source => <li key={source.id}><a className="flex min-h-11 items-center gap-2 break-all text-sm text-teal-800 underline" href={source.url} target="_blank" rel="noreferrer">[{source.id}] {source.title} ↗</a></li>)}</ul></>}</>}
        </section>}
        <div className="mt-12 grid gap-3 sm:grid-cols-3">
          {([['🛡️','Надёжные источники','Приоритет официальным публикациям и первичным данным.'],['🌍','Региональный контекст','Локальные источники, когда важны страна и язык.'],['🔗','Прозрачные ссылки','Проверяйте утверждения по материалам из выдачи.']] as const).map(([icon,title,description]) => <article key={title} className="rounded-2xl border border-[#E2E8F0] bg-white p-5"><span className="inline-flex rounded-xl bg-teal-50 p-2.5 text-teal-800">{icon}</span><h2 className="mt-3 font-semibold">{title}</h2><p className="mt-1.5 text-sm leading-6 text-slate-600">{description}</p></article>)}
        </div>
      </div>
    </main>
    <footer className="border-t border-[#E2E8F0] bg-white"><div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-6 px-5 py-3 text-sm text-slate-600 sm:px-10"><span className="font-semibold text-slate-800">VeriFind</span><span>Ответы ИИ могут содержать ошибки. Сверяйтесь с источниками.</span><button onClick={pro} className="min-h-11 cursor-pointer font-semibold text-teal-800">О VeriFind Pro ↗</button></div></footer>
    <dialog ref={dialog} aria-labelledby="pro-title" className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-xl backdrop:bg-slate-950/35">
      <div className="flex items-center justify-between gap-4"><h2 id="pro-title" className="text-2xl font-bold">VeriFind Pro</h2><form method="dialog"><button autoFocus className="min-h-11 cursor-pointer rounded-lg bg-slate-100 px-3 text-sm">Закрыть</button></form></div>
      <p className="mt-3 text-slate-600">В разработке. Подписки и платежи пока не подключены.</p>
      <ul className="mt-4 list-inside list-disc space-y-2 text-sm">{['Глубокие досье','Красные флаги','Публичные контакты организаций','Сравнение в таблице','Экспорт результатов'].map(value => <li key={value}>{value}</li>)}</ul>
    </dialog>
  </div>
}
