'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'

export interface TestWord {
  w: string
  p: string
  f: string
  t: string
  lvl: number
}

interface Props {
  words: TestWord[]
}

const DURATIONS = [30, 60, 120] as const

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export default function ChineseTypingTest({ words }: Props) {
  const [duration, setDuration] = useState<number>(60)
  const [maxLevel, setMaxLevel] = useState<number>(2)
  const [timeLeft, setTimeLeft] = useState<number>(60)
  const [status, setStatus] = useState<'idle' | 'running' | 'done'>('idle')
  const [queue, setQueue] = useState<TestWord[]>(() => words.filter((x) => x.lvl <= 2))
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState('')
  const [correctKeys, setCorrectKeys] = useState(0)
  const [totalKeys, setTotalKeys] = useState(0)
  const [completedWords, setCompletedWords] = useState(0)
  const [completedChars, setCompletedChars] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const pool = useMemo(() => words.filter((x) => x.lvl <= maxLevel), [words, maxLevel])

  const resetTest = useCallback(
    (nextDuration = duration, nextLevel = maxLevel) => {
      const nextPool = words.filter((x) => x.lvl <= nextLevel)
      setQueue(shuffle(nextPool))
      setIndex(0)
      setTyped('')
      setCorrectKeys(0)
      setTotalKeys(0)
      setCompletedWords(0)
      setCompletedChars(0)
      setTimeLeft(nextDuration)
      setStatus('idle')
      setTimeout(() => inputRef.current?.focus(), 0)
    },
    [duration, maxLevel, words],
  )

  useEffect(() => {
    if (status !== 'running') return
    if (timeLeft <= 0) {
      setStatus('done')
      return
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setStatus('done')
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [status, timeLeft])

  const current = queue[index % Math.max(1, queue.length)] ?? pool[0]
  const target = current?.f ?? ''

  const handleChange = (val: string) => {
    if (status === 'done' || !current) return
    const clean = val.toLowerCase().replace(/[^a-z]/g, '')
    if (status === 'idle' && clean.length > 0) {
      setStatus('running')
    }

    if (clean.length > typed.length) {
      const added = clean.slice(typed.length)
      let hits = 0
      for (let i = 0; i < added.length; i++) {
        const pos = typed.length + i
        if (added[i] === target[pos]) hits++
      }
      setTotalKeys((n) => n + added.length)
      setCorrectKeys((n) => n + hits)
    }

    if (clean === target) {
      setCompletedWords((n) => n + 1)
      setCompletedChars((n) => n + current.w.length)
      setIndex((n) => n + 1)
      setTyped('')
    } else {
      setTyped(clean.slice(0, target.length + 2))
    }
  }

  const elapsedSec = Math.max(1, duration - timeLeft)
  const wpm = status === 'idle' ? 0 : Math.round((completedWords / elapsedSec) * 60)
  const cpm = status === 'idle' ? 0 : Math.round((completedChars / elapsedSec) * 60)
  const accuracy = totalKeys === 0 ? 100 : Math.round((correctKeys / totalKeys) * 100)

  return (
    <div className="rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-sm)] sm:p-6">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-dim">Time:</span>
          {DURATIONS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => {
                setDuration(d)
                resetTest(d, maxLevel)
              }}
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                duration === d
                  ? 'border-brand bg-brand/15 text-ink'
                  : 'border-line text-dim hover:bg-hover'
              }`}
            >
              {d}s
            </button>
          ))}
          <span className="ml-2 text-xs font-medium text-dim">Level:</span>
          {[1, 2, 3].map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setMaxLevel(lvl)
                resetTest(duration, lvl)
              }}
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                maxLevel === lvl
                  ? 'border-brand bg-brand/15 text-ink'
                  : 'border-line text-dim hover:bg-hover'
              }`}
            >
              HSK 1{lvl > 1 ? `–${lvl}` : ''}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => resetTest()}
          className="rounded-lg border border-line px-3 py-1 text-xs font-medium text-ink hover:bg-hover"
        >
          Restart
        </button>
      </div>

      {/* Live Metrics */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-line bg-surface2 p-3 text-center">
          <div className="text-xs text-dim">Time Left</div>
          <div className="mt-1 font-mono text-2xl font-semibold text-brand">{timeLeft}s</div>
        </div>
        <div className="rounded-xl border border-line bg-surface2 p-3 text-center">
          <div className="text-xs text-dim">Speed (WPM)</div>
          <div className="mt-1 font-mono text-2xl font-semibold text-ink">{wpm}</div>
        </div>
        <div className="rounded-xl border border-line bg-surface2 p-3 text-center">
          <div className="text-xs text-dim">Hanzi / min</div>
          <div className="mt-1 font-mono text-2xl font-semibold text-ink">{cpm}</div>
        </div>
        <div className="rounded-xl border border-line bg-surface2 p-3 text-center">
          <div className="text-xs text-dim">Accuracy</div>
          <div className="mt-1 font-mono text-2xl font-semibold text-ink">{accuracy}%</div>
        </div>
      </div>

      {/* Active Word or Results */}
      {status !== 'done' && current ? (
        <div className="mt-6 rounded-2xl border border-line bg-surface2 p-6 text-center">
          <div className="text-xs font-medium uppercase tracking-wider text-dim">
            Type the pinyin (use English keyboard)
          </div>
          <div className="mt-3 text-5xl font-semibold tracking-wide text-ink sm:text-6xl">
            {current.w}
          </div>
          <div className="mt-2 text-base font-medium text-brand">{current.p}</div>
          <div className="mt-1 text-sm text-dim">{current.t}</div>

          {/* Per-letter feedback */}
          <div className="mt-5 flex justify-center gap-1 font-mono text-2xl tracking-wider">
            {target.split('').map((ch, idx) => {
              const userCh = typed[idx]
              let color = 'text-dim/50'
              if (userCh !== undefined) {
                color = userCh === ch ? 'text-emerald-500' : 'text-rose-500 underline'
              }
              return (
                <span key={idx} className={color}>
                  {ch}
                </span>
              )
            })}
          </div>

          <input
            ref={inputRef}
            type="text"
            value={typed}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Start typing pinyin to begin timer..."
            autoComplete="off"
            spellCheck={false}
            className="mx-auto mt-5 block w-full max-w-sm rounded-xl border border-brand/50 bg-surface px-4 py-2.5 text-center font-mono text-base text-ink outline-none focus:border-brand"
          />

          <div className="mt-4 text-xs text-dim">
            Next up:{' '}
            {queue
              .slice((index + 1) % queue.length, ((index + 1) % queue.length) + 4)
              .map((w) => w.w)
              .join(' · ')}
          </div>
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-brand/40 bg-surface2 p-6 text-center">
          <div className="text-xs font-medium uppercase tracking-wider text-brand">
            Test Complete
          </div>
          <div className="mt-2 text-3xl font-semibold text-ink">
            {wpm} WPM · {cpm} Chinese Characters/min
          </div>
          <p className="mt-2 text-sm text-dim">
            You completed {completedWords} words ({completedChars} characters) in {duration}s with{' '}
            {accuracy}% keystroke accuracy.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => resetTest()}
              className="rounded-xl bg-brand px-5 py-2 text-sm font-medium text-white hover:opacity-90"
            >
              Take Test Again
            </button>
            <Link
              href="/practice"
              className="rounded-xl border border-line bg-surface px-5 py-2 text-sm font-medium text-ink hover:bg-hover"
            >
              Practise with FSRS Review →
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
