import { useEffect, useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import type { Lesson } from '../types'

type Slide = { kind: string; render: () => JSX.Element }

/**
 * Step-through presenter for the Class Display. Shows what pupils need to see
 * (big question, words, each stage's pupil task, discussion questions). The
 * teacher-only detail stays in the lesson plan.
 */
export default function LessonPresenter({ lesson, title, weekTopic, dayLabel }: {
  lesson?: Lesson
  title: string
  weekTopic?: string
  dayLabel?: string
}) {
  const [index, setIndex] = useState(0)

  const slides = useMemo<Slide[]>(() => {
    if (!lesson) return []
    const list: Slide[] = []
    list.push({
      kind: 'Today',
      render: () => (
        <div className="text-center space-y-6">
          <div className="text-8xl">{lesson.emoji}</div>
          <h1 className="text-6xl font-extrabold text-[#2C221E]">{title}</h1>
          {lesson.bigQuestion && (
            <p className="text-4xl font-semibold text-[#8A5A12] max-w-4xl mx-auto">{lesson.bigQuestion}</p>
          )}
        </div>
      ),
    })
    if (lesson.objectives?.length) {
      list.push({
        kind: 'Learning',
        render: () => (
          <div className="space-y-6 max-w-4xl mx-auto">
            <h2 className="text-5xl font-bold text-[#2C221E]">By the end of today</h2>
            <ul className="space-y-4 text-3xl text-[#2C221E]">
              {lesson.objectives!.map((o, i) => (<li key={i} className="flex gap-3"><span>🎯</span><span>{o}</span></li>))}
            </ul>
          </div>
        ),
      })
    }
    if (lesson.keyVocabulary?.length) {
      list.push({
        kind: 'Words',
        render: () => (
          <div className="space-y-6 max-w-5xl mx-auto">
            <h2 className="text-5xl font-bold text-[#2C221E]">Key words</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {lesson.keyVocabulary!.map((v) => (
                <div key={v.word} className="bg-white/80 rounded-2xl p-5 shadow">
                  <div className="text-3xl font-extrabold text-[#8A5A12]">{v.word}</div>
                  <div className="text-2xl text-[#2C221E]">{v.meaning}</div>
                </div>
              ))}
            </div>
          </div>
        ),
      })
    }
    ;(lesson.stages ?? []).forEach((s, i) => {
      list.push({
        kind: `${s.minutes} min`,
        render: () => (
          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="text-2xl font-semibold text-[#8A5A12]">Step {i + 1} · {s.minutes} minutes</div>
            <h2 className="text-5xl font-bold text-[#2C221E]">{s.name}</h2>
            <div className="bg-white/80 rounded-2xl p-6 shadow text-3xl leading-snug text-[#2C221E]">{s.pupilsDo}</div>
          </div>
        ),
      })
    })
    if (lesson.discussionQuestions?.length) {
      list.push({
        kind: 'Talk',
        render: () => (
          <div className="space-y-6 max-w-4xl mx-auto">
            <h2 className="text-5xl font-bold text-[#2C221E]">Let's talk about it</h2>
            <ul className="space-y-4 text-3xl text-[#2C221E]">
              {lesson.discussionQuestions.map((q, i) => (<li key={i} className="flex gap-3"><span>💬</span><span>{q}</span></li>))}
            </ul>
          </div>
        ),
      })
    }
    if (lesson.checks?.exitQuestion) {
      list.push({
        kind: 'Exit',
        render: () => (
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <h2 className="text-5xl font-bold text-[#2C221E]">Before you go</h2>
            <p className="text-4xl font-semibold text-[#8A5A12]">{lesson.checks!.exitQuestion}</p>
          </div>
        ),
      })
    }
    return list
  }, [lesson, title])

  const last = slides.length - 1
  const go = (d: number) => setIndex((i) => Math.max(0, Math.min(last, i + d)))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t && ['INPUT', 'TEXTAREA'].includes(t.tagName)) return
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); go(1) }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [last])

  if (!lesson || slides.length === 0) {
    return (
      <div className="text-center space-y-4">
        <h1 className="text-6xl font-extrabold text-[#2C221E]">{title}</h1>
        {weekTopic && <p className="text-3xl text-[#8A5A12]">{weekTopic}</p>}
      </div>
    )
  }

  return (
    <div className="w-full flex flex-col items-center gap-8">
      <div className="text-xl font-semibold text-[#8A5A12]">{weekTopic}{dayLabel ? ` · ${dayLabel}` : ''}</div>
      <div className="w-full min-h-[50vh] flex items-center justify-center">{slides[index].render()}</div>
      <div className="flex items-center gap-4">
        <Button variant="outline" size="lg" onClick={() => go(-1)} disabled={index === 0} aria-label="Previous">← Back</Button>
        <div className="flex gap-2" aria-label={`Slide ${index + 1} of ${slides.length}`}>
          {slides.map((s, i) => (
            <button key={i} onClick={() => setIndex(i)} aria-label={`Go to ${s.kind}`}
              className={`h-3 rounded-full transition-all ${i === index ? 'w-8 bg-[#C9831D]' : 'w-3 bg-[#C9831D]/40'}`} />
          ))}
        </div>
        <Button size="lg" onClick={() => go(1)} disabled={index === last} aria-label="Next">Next →</Button>
      </div>
    </div>
  )
}
