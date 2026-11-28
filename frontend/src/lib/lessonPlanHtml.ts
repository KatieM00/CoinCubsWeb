import type { CurriculumModule, Lesson } from '../types'

const esc = (v: unknown) =>
  String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const list = (items: string[] = []) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`

/** Builds a complete, printable HTML document for a lesson plan. */
export function buildLessonPlanHtml(
  lesson: Lesson,
  module: CurriculumModule,
  dayType: 'monday' | 'friday',
  lessonNumber: number,
): string {
  const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })
  const day = dayType === 'monday' ? 'Monday' : 'Friday'

  const stages = (lesson.stages ?? [])
    .map(
      (s, i) => `
      <tr>
        <td class="nowrap"><strong>${i + 1}. ${esc(s.name)}</strong><br/>${s.minutes} mins</td>
        <td>${esc(s.teacherDoes)}${s.inCoinCubs ? `<div class="coincubs"><strong>In CoinCubs:</strong> ${esc(s.inCoinCubs)}</div>` : ''}</td>
        <td>${esc(s.pupilsDo)}</td>
      </tr>`,
    )
    .join('')

  const section = (title: string, body: string) =>
    body ? `<div class="section"><div class="section-title">${title}</div>${body}</div>` : ''

  return `<!DOCTYPE html>
<html lang="en-GB"><head><meta charset="utf-8"/><title>Lesson plan: ${esc(lesson.title)}</title>
<style>
  @page { margin: 1.5cm; }
  body { font-family: Arial, sans-serif; color: #2c221e; line-height: 1.5; font-size: 13px; max-width: 820px; margin: 0 auto; padding: 16px; }
  h1 { font-size: 24px; margin: 0 0 4px; color: #7c3aed; }
  .sub { color: #666; margin-bottom: 14px; }
  .meta { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 14px; }
  .meta div { background: #f5f5f5; border: 1px solid #ddd; border-radius: 6px; padding: 6px 8px; }
  .meta b { display: block; font-size: 10px; text-transform: uppercase; color: #666; }
  .section { margin-bottom: 14px; break-inside: avoid; }
  .section-title { font-weight: bold; color: #7c3aed; border-bottom: 2px solid #7c3aed; margin-bottom: 6px; padding-bottom: 2px; }
  .big { background: #fff8e7; border: 1px solid #ddb76f; border-radius: 6px; padding: 8px 10px; font-weight: bold; }
  .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  ul { margin: 0; padding-left: 18px; }
  table { width: 100%; border-collapse: collapse; }
  th, td { border: 1px solid #ccc; padding: 6px; vertical-align: top; text-align: left; }
  th { background: #f0eaff; }
  .nowrap { width: 130px; }
  .coincubs { margin-top: 6px; background: #eaf5ee; padding: 4px 6px; border-radius: 4px; }
  .note { background: #fff4e5; border: 1px solid #f0c27b; border-radius: 6px; padding: 8px 10px; }
  .small { font-size: 11px; color: #666; margin-top: 16px; }
</style></head><body>
  <h1>${esc(lesson.emoji ?? '')} ${esc(lesson.title)}</h1>
  <div class="sub">Week ${module.weekNumber}: ${esc(module.moduleName)} · ${day} lesson</div>
  <div class="meta">
    <div><b>Subject</b>${esc(lesson.subject ?? 'Financial education')}</div>
    <div><b>Date</b>${today}</div>
    <div><b>Lesson</b>${lessonNumber} of 16</div>
    <div><b>Length</b>${lesson.durationMinutes ?? 30} minutes</div>
  </div>
  ${lesson.bigQuestion ? `<div class="section"><div class="big">Big question: ${esc(lesson.bigQuestion)}</div></div>` : ''}
  ${section('Lesson focus', `<p>${esc(lesson.lessonFocus ?? lesson.teacherScript)}</p>`)}
  <div class="cols">
    ${section('Learning objectives', list(lesson.objectives ?? module.learningObjectives))}
    ${section('Prior learning', `<p>${esc(lesson.priorLearning ?? '')}</p>`)}
  </div>
  <div class="cols">
    ${section('Materials', list(lesson.materials))}
    ${section('Key vocabulary', list((lesson.keyVocabulary ?? []).map((v) => `${v.word}: ${v.meaning}`)))}
  </div>
  ${section('Teacher opener', `<p>${esc(lesson.teacherScript)}</p>`)}
  ${lesson.stages ? section('Lesson structure', `<table><tr><th>Stage</th><th>Teacher</th><th>Pupils</th></tr>${stages}</table>`) : ''}
  ${section('Key questions and model answers', list((lesson.keyQuestions ?? []).map((q) => `${q.question} → ${q.modelAnswer}`)))}
  ${section('Common misconceptions', list(lesson.misconceptions))}
  ${lesson.differentiation ? section('Differentiation', list([`Support: ${lesson.differentiation.support}`, `Core: ${lesson.differentiation.core}`, `Challenge: ${lesson.differentiation.challenge}`])) : ''}
  ${lesson.checks ? section('Assessment', `${list(lesson.checks.lookFors)}<p><strong>Exit question:</strong> ${esc(lesson.checks.exitQuestion)}</p>`) : section('Assessment', `<p>${esc(lesson.assessment ?? '')}</p>`)}
  ${lesson.sensitivityNote ? section('Be sensitive to', `<div class="note">${esc(lesson.sensitivityNote)}</div>`) : ''}
  ${lesson.homeLink ? section('Home link (optional)', `<p>${esc(lesson.homeLink)}</p>`) : ''}
  ${lesson.links ? section('Curriculum links (indicative)', `${list(lesson.links.moneyFramework.map((l) => `Financial education framework: ${l}`))}${list(lesson.links.pshe.map((l) => `PSHE: ${l}`))}${list(lesson.links.maths.map((l) => `Maths: ${l}`))}`) : ''}
  <div class="small">Curriculum links are indicative. Please check them against your own school's scheme of work.</div>
</body></html>`
}
