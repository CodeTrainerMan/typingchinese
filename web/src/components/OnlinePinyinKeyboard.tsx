'use client'

import { useCallback, useMemo, useState } from 'react'
import Link from 'next/link'

export interface KeyboardEntry {
  w: string
  f: string
  p: string
  t: string
}

interface Props {
  entries: KeyboardEntry[]
}

const TONE_ROWS = [
  ['ā', 'á', 'ǎ', 'à'],
  ['ē', 'é', 'ě', 'è'],
  ['ī', 'í', 'ǐ', 'ì'],
  ['ō', 'ó', 'ǒ', 'ò'],
  ['ū', 'ú', 'ǔ', 'ù'],
  ['ǖ', 'ǘ', 'ǚ', 'ǜ', 'ü'],
]

const PUNCTUATION = ['，', '。', '？', '！', '、', '：', '；', '“', '”', '（', '）', '《', '》']

function findCandidates(entries: KeyboardEntry[], rawInput: string) {
  const q = rawInput.trim().toLowerCase().replace(/u:/g, 'v')
  if (!q) return { candidates: [] as KeyboardEntry[], matchedLen: 0 }
  const exact: KeyboardEntry[] = []
  const prefix: KeyboardEntry[] = []
  for (const item of entries) {
    if (item.f === q) {
      exact.push(item)
    } else if (item.f.startsWith(q)) {
      prefix.push(item)
    }
    if (exact.length + prefix.length >= 60) break
  }
  if (exact.length + prefix.length > 0) {
    return { candidates: [...exact, ...prefix].slice(0, 45), matchedLen: q.length }
  }
  for (let len = q.length - 1; len >= 1; len--) {
    const sub = q.slice(0, len)
    const subExact: KeyboardEntry[] = []
    for (const item of entries) {
      if (item.f === sub) subExact.push(item)
      if (subExact.length >= 20) break
    }
    if (subExact.length > 0) {
      return { candidates: subExact, matchedLen: len }
    }
  }
  return { candidates: [] as KeyboardEntry[], matchedLen: 0 }
}

export default function OnlinePinyinKeyboard({ entries }: Props) {
  const [text, setText] = useState('')
  const [pinyinInput, setPinyinInput] = useState('')
  const [copied, setCopied] = useState(false)
  const [page, setPage] = useState(0)

  const match = useMemo(() => findCandidates(entries, pinyinInput), [entries, pinyinInput])
  const { candidates, matchedLen } = match

  const pageSize = 9
  const maxPage = Math.max(0, Math.ceil(candidates.length / pageSize) - 1)
  const visibleCandidates = candidates.slice(page * pageSize, (page + 1) * pageSize)

  const commitCandidate = useCallback(
    (word: string) => {
      setText((prev) => prev + word)
      setPinyinInput((prev) => {
        const trimmed = prev.trim()
        return matchedLen > 0 && matchedLen < trimmed.length ? trimmed.slice(matchedLen) : ''
      })
      setPage(0)
    },
    [matchedLen],
  )

  const handlePinyinKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === ' ' || e.key === 'Enter') {
      if (visibleCandidates.length > 0) {
        e.preventDefault()
        commitCandidate(visibleCandidates[0].w)
      } else if (e.key === ' ' && pinyinInput.trim() === '') {
        e.preventDefault()
        setText((prev) => prev + ' ')
      }
      return
    }
    if (/^[1-9]$/.test(e.key) && pinyinInput.trim().length > 0) {
      const idx = Number(e.key) - 1
      if (visibleCandidates[idx]) {
        e.preventDefault()
        commitCandidate(visibleCandidates[idx].w)
      }
      return
    }
    if (e.key === '=' || e.key === 'ArrowRight') {
      if (page < maxPage) {
        e.preventDefault()
        setPage((p) => p + 1)
      }
      return
    }
    if (e.key === '-' || e.key === 'ArrowLeft') {
      if (page > 0) {
        e.preventDefault()
        setPage((p) => p - 1)
      }
    }
  }

  const copyText = async () => {
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  }

  const speakText = () => {
    if (!text || typeof window === 'undefined' || !('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'zh-CN'
    window.speechSynthesis.speak(u)
  }

  return (
    <div className="rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-sm)] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-medium uppercase tracking-wider text-brand">
            Online Pinyin IME
          </span>
          <h2 className="mt-0.5 text-lg font-semibold text-ink">
            Type Pinyin below, press Space or 1–9 to pick Chinese characters
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={speakText}
            disabled={!text}
            className="rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-ink transition hover:bg-hover disabled:opacity-40"
          >
            Listen
          </button>
          <button
            type="button"
            onClick={copyText}
            disabled={!text}
            className="rounded-lg bg-brand px-3 py-1.5 text-xs font-medium text-white transition hover:opacity-90 disabled:opacity-40"
          >
            {copied ? 'Copied!' : 'Copy text'}
          </button>
          <button
            type="button"
            onClick={() => setText('')}
            disabled={!text}
            className="rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-dim transition hover:bg-hover disabled:opacity-40"
          >
            Clear
          </button>
        </div>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Your Chinese characters will appear here... (e.g. 你好，我在学习中文。)"
        rows={4}
        className="mt-4 w-full rounded-xl border border-line bg-surface2 p-4 text-lg leading-relaxed text-ink outline-none focus:border-brand"
      />

      <div className="mt-4">
        <label htmlFor="pinyin-ime-input" className="block text-xs font-medium text-dim">
          Pinyin input box (use <code className="text-ink">v</code> for <code className="text-ink">ü</code>, e.g. <code className="text-ink">nihao</code>, <code className="text-ink">zhongguo</code>, <code className="text-ink">nv</code>)
        </label>
        <input
          id="pinyin-ime-input"
          type="text"
          value={pinyinInput}
          onChange={(e) => {
            setPinyinInput(e.target.value)
            setPage(0)
          }}
          onKeyDown={handlePinyinKeyDown}
          placeholder="Type pinyin here... e.g. nihao, xiexie, xuexi"
          autoComplete="off"
          spellCheck={false}
          className="mt-1.5 w-full rounded-xl border border-brand/50 bg-surface2 px-4 py-3 font-mono text-base text-ink outline-none focus:border-brand"
        />
      </div>

      {/* Candidate Bar */}
      <div className="mt-3 min-h-[3.25rem] rounded-xl border border-line bg-surface2 p-2.5">
        {visibleCandidates.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2">
            {visibleCandidates.map((c, idx) => (
              <button
                key={`${c.w}-${c.f}-${idx}`}
                type="button"
                onClick={() => commitCandidate(c.w)}
                title={`${c.p} — ${c.t}`}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-sm transition ${
                  idx === 0
                    ? 'border-brand bg-brand/10 font-semibold text-ink'
                    : 'border-line bg-surface text-ink hover:border-brand/60 hover:bg-hover'
                }`}
              >
                <span className="text-xs font-mono text-dim">{idx + 1}.</span>
                <span className="text-base">{c.w}</span>
                <span className="text-[11px] text-dim">{c.p}</span>
              </button>
            ))}
            {candidates.length > pageSize && (
              <div className="ml-auto flex items-center gap-1 text-xs text-dim">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  disabled={page === 0}
                  className="rounded border border-line px-2 py-0.5 hover:bg-hover disabled:opacity-40"
                >
                  ‹
                </button>
                <span>{page + 1}/{maxPage + 1}</span>
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(maxPage, p + 1))}
                  disabled={page >= maxPage}
                  className="rounded border border-line px-2 py-0.5 hover:bg-hover disabled:opacity-40"
                >
                  ›
                </button>
              </div>
            )}
          </div>
        ) : (
          <p className="px-1 py-1 text-xs text-dim">
            {pinyinInput.trim()
              ? 'No matching HSK/common word found — try shorter syllables (e.g. "ni", "hao", "zhong").'
              : 'Start typing pinyin above to see Chinese character candidates.'}
          </p>
        )}
      </div>

      {/* Quick Punctuation & Tone Marks */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <div className="text-xs font-medium text-dim">Chinese Punctuation</div>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {PUNCTUATION.map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => setText((prev) => prev + ch)}
                className="rounded-md border border-line bg-surface2 px-2 py-1 text-sm text-ink hover:border-brand/60 hover:bg-hover"
              >
                {ch}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="text-xs font-medium text-dim">Pinyin Tone Vowels (click to insert)</div>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {TONE_ROWS.flat().map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => setText((prev) => prev + ch)}
                className="rounded-md border border-line bg-surface2 px-2 py-1 font-mono text-xs text-ink hover:border-brand/60 hover:bg-hover"
              >
                {ch}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-xs text-dim">
        <span>Want structured pinyin drills instead?</span>
        <div className="flex flex-wrap gap-2">
          <Link href="/practice" className="rounded-lg border border-line px-3 py-1.5 font-medium text-ink hover:bg-hover">
            Start Typing Practice →
          </Link>
          <Link href="/typing-test" className="rounded-lg border border-line px-3 py-1.5 font-medium text-ink hover:bg-hover">
            Take Typing Speed Test →
          </Link>
        </div>
      </div>
    </div>
  )
}
