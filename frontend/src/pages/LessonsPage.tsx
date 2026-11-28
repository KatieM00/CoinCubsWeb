// @ts-nocheck
import { buildLessonPlanHtml } from '@/lib/lessonPlanHtml';
import { useState, useEffect } from 'react';
import { useIsCallerAdmin, useGetCurriculumModules, useGetCurrentWeek, useInitializeCurriculum, useStartMondayLesson, useStartFridayLesson, useSkipToWeek, useRestartCurriculum, useGetLessonCompletions, useUpdateLessonNotes } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// lucide-react removed
import { toast } from 'sonner';
import { useNavigate } from '@tanstack/react-router';
import { CurriculumModule, LessonCompletion } from '../types';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

export default function LessonsPage() {
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();
  const { data: curriculumModules, isLoading: modulesLoading } = useGetCurriculumModules();
  const { data: currentWeek, isLoading: weekLoading } = useGetCurrentWeek();
  const { data: lessonCompletions = [] } = useGetLessonCompletions();
  const navigate = useNavigate();
  const initCurriculum = useInitializeCurriculum();
  const startMonday = useStartMondayLesson();
  const startFriday = useStartFridayLesson();
  const skipWeek = useSkipToWeek();
  const restartCurriculum = useRestartCurriculum();
  const updateNotes = useUpdateLessonNotes();

  useEffect(() => {
    if (!modulesLoading && curriculumModules && curriculumModules.length === 0) {
      initCurriculum.mutate();
    }
  }, [modulesLoading, curriculumModules]);

  const handleStartMondayLesson = async (weekNumber: bigint) => {
    try {
      await startMonday.mutateAsync(weekNumber);
      toast.success('Monday lesson started');
      // Lesson content lives in this browser tab, so take the teacher straight to the Class Display
      navigate({ to: '/class-display' });
    } catch (error) {
      toast.error('Failed to start lesson');
      console.error(error);
    }
  };

  const handleStartFridayLesson = async (weekNumber: bigint) => {
    try {
      await startFriday.mutateAsync(weekNumber);
      toast.success('Friday lesson started');
      navigate({ to: '/class-display' });
    } catch (error) {
      toast.error('Failed to start lesson');
      console.error(error);
    }
  };

  const handleSkipToWeek = async (weekNumber: string) => {
    try {
      await skipWeek.mutateAsync(BigInt(weekNumber));
      toast.success(`Jumped to Week ${weekNumber}`);
    } catch (error) {
      toast.error('Failed to skip to week');
      console.error(error);
    }
  };

  const handleRestartCurriculum = async () => {
    try {
      await restartCurriculum.mutateAsync();
      toast.success('Curriculum restarted successfully!');
    } catch (error) {
      toast.error('Failed to restart curriculum');
      console.error(error);
    }
  };

  const handleExportAllPDF = () => {
    if (lessonCompletions.length === 0) {
      toast.error('No completed lessons to export');
      return;
    }

    // Sort completions by week and day
    const sortedCompletions = [...lessonCompletions].sort((a, b) =>
      a.weekNumber - b.weekNumber || (a.dayType === 'monday' ? -1 : 1)
    );

    // Create printable HTML content
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      toast.error('Please allow pop-ups to export PDF');
      return;
    }

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>All Lesson Notes - CoinCubs Curriculum</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              max-width: 800px;
              margin: 40px auto;
              padding: 20px;
              color: #333;
            }
            h1 {
              color: #7C3AED;
              border-bottom: 3px solid #7C3AED;
              padding-bottom: 10px;
              margin-bottom: 30px;
            }
            .lesson-note {
              margin-bottom: 30px;
              padding: 20px;
              border: 2px solid #E5E7EB;
              border-radius: 8px;
              page-break-inside: avoid;
            }
            .lesson-header {
              display: flex;
              justify-content: space-between;
              align-items: flex-start;
              margin-bottom: 15px;
            }
            .lesson-title {
              font-size: 18px;
              font-weight: bold;
              color: #1F2937;
              margin-bottom: 5px;
            }
            .lesson-meta {
              font-size: 14px;
              color: #6B7280;
            }
            .lesson-date {
              font-size: 12px;
              color: #9CA3AF;
              text-align: right;
            }
            .lesson-notes {
              margin-top: 15px;
              padding-top: 15px;
              border-top: 1px solid #E5E7EB;
              line-height: 1.6;
              white-space: pre-wrap;
            }
            .no-notes {
              font-style: italic;
              color: #9CA3AF;
            }
            .footer {
              margin-top: 40px;
              padding-top: 20px;
              border-top: 2px solid #E5E7EB;
              text-align: center;
              color: #6B7280;
              font-size: 12px;
            }
            @media print {
              body {
                margin: 0;
                padding: 20px;
              }
            }
          </style>
        </head>
        <body>
          <h1>📚 CoinCubs Curriculum - All Lesson Notes</h1>
          ${sortedCompletions.map((completion) => {
            const module = curriculumModules?.find(m => Number(m.weekNumber) === completion.weekNumber);
            const lesson = completion.dayType === 'monday' ? module?.mondayLesson : module?.fridayLesson;
            const date = new Date(completion.completedAt);

            return `
              <div class="lesson-note">
                <div class="lesson-header">
                  <div>
                    <div class="lesson-title">${lesson?.title || 'Lesson'}</div>
                    <div class="lesson-meta">
                      Week ${completion.weekNumber} • ${completion.dayType.charAt(0).toUpperCase() + completion.dayType.slice(1)}
                      ${module ? ` • ${module.moduleName}` : ''}
                    </div>
                  </div>
                  <div class="lesson-date">
                    Completed: ${date.toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </div>
                </div>
                <div class="lesson-notes">
                  ${completion.notes ? completion.notes : '<span class="no-notes">No notes recorded</span>'}
                </div>
              </div>
            `;
          }).join('')}
          <div class="footer">
            Generated on ${new Date().toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
              hour: 'numeric',
              minute: '2-digit'
            })}
          </div>
        </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();

    // Wait for content to load, then trigger print dialog
    printWindow.onload = () => {
      setTimeout(() => {
        printWindow.print();
      }, 250);
    };

    toast.success('Opening print dialog...');
  };

  if (adminLoading || modulesLoading || weekLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-7xl space-y-6">
        <Skeleton className="h-32 w-full rounded-3xl" />
        <Skeleton className="h-64 w-full rounded-3xl" />
        <Skeleton className="h-96 w-full rounded-3xl" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <Alert variant="destructive">
          <AlertDescription>
            Only teachers can access the Lessons page.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  const currentWeekNumber = currentWeek ? Number(currentWeek) : 1;

  return (
    <div className="container mx-auto px-3 sm:px-4 md:px-6 py-6 md:py-8 max-w-7xl space-y-6 md:space-y-8">
      {/* Lesson Cards in Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {curriculumModules && curriculumModules.length > 0 ? (
          curriculumModules.map((module) => {
            const isCurrent = Number(module.weekNumber) === currentWeekNumber;
            const mondayCompletion = lessonCompletions.find(
              (c: LessonCompletion) => c.weekNumber === Number(module.weekNumber) && c.dayType === 'monday'
            );
            const fridayCompletion = lessonCompletions.find(
              (c: LessonCompletion) => c.weekNumber === Number(module.weekNumber) && c.dayType === 'friday'
            );

            return (
              <LessonCard
                key={Number(module.weekNumber)}
                module={module}
                isCurrent={isCurrent}
                mondayCompletion={mondayCompletion}
                fridayCompletion={fridayCompletion}
                onStartMonday={handleStartMondayLesson}
                onStartFriday={handleStartFridayLesson}
                startMondayPending={startMonday.isPending}
                startFridayPending={startFriday.isPending}
                updateNotes={updateNotes}
                curriculumModules={curriculumModules}
              />
            );
          })
        ) : (
          <div className="col-span-full text-center py-8 text-gray-500">
            <p>Initializing curriculum...</p>
          </div>
        )}
      </div>

      {/* Curriculum Controls Section */}
      <Card className="shadow-xl bg-gradient-to-br from-[#FFF8E7] to-[#E8C391]/30">
        <CardHeader>
          <CardTitle className="text-lg md:text-xl text-[#3E2723]">Curriculum Controls</CardTitle>
          <CardDescription>Navigate, restart, or export lesson plans</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {/* Week Navigation Dropdown */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Jump to Week</label>
              <Select onValueChange={handleSkipToWeek} disabled={skipWeek.isPending}>
                <SelectTrigger className="h-11 md:h-12 text-base">
                  <SelectValue placeholder="Select week..." />
                </SelectTrigger>
                <SelectContent>
                  {curriculumModules?.map((module) => (
                    <SelectItem key={Number(module.weekNumber)} value={String(module.weekNumber)}>
                      Week {Number(module.weekNumber)}: {module.moduleName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Restart Curriculum */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Reset Progress</label>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" className="w-full h-11 md:h-12 text-base" disabled={restartCurriculum.isPending}>
                    🔄
                    Restart Curriculum
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Restart Curriculum?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will reset the curriculum to Week 1 and mark all modules as incomplete. This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleRestartCurriculum} className="bg-red-600 hover:bg-red-700">
                      Restart Curriculum
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>

            {/* Export All Lesson Notes */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Export Notes</label>
              <Button
                variant="outline"
                className="w-full h-11 md:h-12 text-base"
                onClick={handleExportAllPDF}
                disabled={lessonCompletions.length === 0}
              >
                📥
                Export All Notes ({lessonCompletions.length})
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Lesson plan dialog: full structured plan with print option
function PrintableLessonPlan({
  lesson,
  module,
  dayType,
  lessonNumber,
  onClose
}: {
  lesson: any;
  module: CurriculumModule;
  dayType: 'monday' | 'friday';
  lessonNumber: number;
  onClose: () => void;
}) {
  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      toast.error('Please allow pop-ups to print lesson plan');
      return;
    }
    printWindow.document.write(buildLessonPlanHtml(lesson, module, dayType, lessonNumber));
    printWindow.document.close();
    printWindow.onload = () => setTimeout(() => printWindow.print(), 250);
    toast.success('Opening print dialog...');
  };

  const Heading = ({ children }: { children: React.ReactNode }) => (
    <h3 className="text-base font-bold text-[#3E2723] border-b-2 border-[#DDB76F] pb-1 mb-3">{children}</h3>
  );
  const Bullets = ({ items }: { items?: string[] }) => (
    <ul className="list-disc list-inside space-y-1">{(items ?? []).map((t, i) => (<li key={i}>{t}</li>))}</ul>
  );

  const day = dayType === 'monday' ? 'Monday' : 'Friday';

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between gap-4">
            <div>
              <DialogTitle className="text-2xl">{lesson.emoji} {lesson.title}</DialogTitle>
              <DialogDescription>
                Week {module.weekNumber}: {module.moduleName} · {day} · {lesson.durationMinutes ?? 30} minutes
              </DialogDescription>
            </div>
            <Button onClick={handlePrint} className="gap-2 shrink-0">🖨️ Print</Button>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4 text-sm">
          {lesson.bigQuestion && (
            <div className="bg-[#FFF8E7] border border-[#DDB76F] rounded-lg p-4 font-semibold text-base">
              Big question: {lesson.bigQuestion}
            </div>
          )}

          <div>
            <Heading>Lesson focus</Heading>
            <p>{lesson.lessonFocus || lesson.teacherScript}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 p-4 rounded-lg">
              <Heading>Learning objectives</Heading>
              <Bullets items={lesson.objectives || module.learningObjectives} />
            </div>
            <div className="bg-[#E8C391]/20 p-4 rounded-lg">
              <Heading>Materials</Heading>
              <Bullets items={lesson.materials || ['Class Display', 'Whiteboard']} />
            </div>
          </div>

          {lesson.priorLearning && (
            <div><Heading>Prior learning</Heading><p>{lesson.priorLearning}</p></div>
          )}

          {lesson.keyVocabulary && (
            <div>
              <Heading>Key vocabulary</Heading>
              <div className="grid sm:grid-cols-2 gap-2">
                {lesson.keyVocabulary.map((v: any) => (
                  <div key={v.word} className="bg-gray-50 rounded-lg p-2"><strong>{v.word}</strong>: {v.meaning}</div>
                ))}
              </div>
            </div>
          )}

          <div>
            <Heading>Teacher opener</Heading>
            <p className="italic">“{lesson.teacherScript}”</p>
          </div>

          {lesson.stages ? (
            <div>
              <Heading>Lesson structure ({lesson.durationMinutes ?? 30} minutes)</Heading>
              <div className="space-y-3">
                {lesson.stages.map((st: any, i: number) => (
                  <div key={i} className="border border-[#DDB76F]/60 rounded-lg overflow-hidden">
                    <div className="bg-[#FFF8E7] px-3 py-2 font-bold flex justify-between">
                      <span>{i + 1}. {st.name}</span>
                      <span className="text-[#C9831D]">{st.minutes} mins</span>
                    </div>
                    <div className="p-3 space-y-2">
                      <p><strong>Teacher:</strong> {st.teacherDoes}</p>
                      <p><strong>Pupils:</strong> {st.pupilsDo}</p>
                      {st.inCoinCubs && (
                        <p className="bg-green-50 rounded p-2"><strong>In CoinCubs:</strong> {st.inCoinCubs}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <Heading>Structure/Activity</Heading>
              <div className="whitespace-pre-line">{lesson.structure}</div>
            </div>
          )}

          {lesson.keyQuestions && (
            <div>
              <Heading>Key questions and model answers</Heading>
              <ul className="space-y-2">
                {lesson.keyQuestions.map((q: any, i: number) => (
                  <li key={i}><strong>{q.question}</strong><br /><span className="text-gray-600">{q.modelAnswer}</span></li>
                ))}
              </ul>
            </div>
          )}

          {lesson.misconceptions && (
            <div><Heading>Common misconceptions</Heading><Bullets items={lesson.misconceptions} /></div>
          )}

          {lesson.differentiation && (
            <div>
              <Heading>Differentiation</Heading>
              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-blue-50 rounded-lg p-3"><strong>Support</strong><p>{lesson.differentiation.support}</p></div>
                <div className="bg-green-50 rounded-lg p-3"><strong>Core</strong><p>{lesson.differentiation.core}</p></div>
                <div className="bg-purple-50 rounded-lg p-3"><strong>Challenge</strong><p>{lesson.differentiation.challenge}</p></div>
              </div>
            </div>
          )}

          <div>
            <Heading>Assessment</Heading>
            {lesson.checks ? (
              <>
                <Bullets items={lesson.checks.lookFors} />
                <p className="mt-2"><strong>Exit question:</strong> {lesson.checks.exitQuestion}</p>
              </>
            ) : (
              <p>{lesson.assessment}</p>
            )}
          </div>

          {lesson.sensitivityNote && (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <strong>Be sensitive to:</strong> {lesson.sensitivityNote}
            </div>
          )}

          {lesson.homeLink && (
            <div><Heading>Home link (optional)</Heading><p>{lesson.homeLink}</p></div>
          )}

          {lesson.links && (
            <div>
              <Heading>Curriculum links (indicative)</Heading>
              <Bullets items={[
                ...lesson.links.moneyFramework.map((l: string) => `Financial education framework: ${l}`),
                ...lesson.links.pshe.map((l: string) => `PSHE: ${l}`),
                ...lesson.links.maths.map((l: string) => `Maths: ${l}`),
              ]} />
              <p className="text-xs text-gray-500 mt-2">
                These links are indicative. Please check them against your own school's scheme of work.
              </p>
            </div>
          )}
        </div>
        <DialogFooter><Button variant="outline" onClick={onClose}>Close</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Lesson Card Component with Expandable Sections
function LessonCard({
  module,
  isCurrent,
  mondayCompletion,
  fridayCompletion,
  onStartMonday,
  onStartFriday,
  startMondayPending,
  startFridayPending,
  updateNotes,
  curriculumModules
}: {
  module: CurriculumModule;
  isCurrent: boolean;
  mondayCompletion?: LessonCompletion;
  fridayCompletion?: LessonCompletion;
  onStartMonday: (weekNumber: bigint) => void;
  onStartFriday: (weekNumber: bigint) => void;
  startMondayPending: boolean;
  startFridayPending: boolean;
  updateNotes: any;
  curriculumModules: CurriculumModule[] | undefined;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showNotesDialog, setShowNotesDialog] = useState(false);
  const [selectedDay, setSelectedDay] = useState<'monday' | 'friday' | null>(null);
  const [editedNotes, setEditedNotes] = useState('');
  const [showLessonPlan, setShowLessonPlan] = useState<'monday' | 'friday' | null>(null);
  const [activeDay, setActiveDay] = useState<'monday' | 'friday'>('monday');

  const handleViewNotes = (dayType: 'monday' | 'friday') => {
    const completion = dayType === 'monday' ? mondayCompletion : fridayCompletion;
    setSelectedDay(dayType);
    setEditedNotes(completion?.notes || '');
    setShowNotesDialog(true);
  };

  const handleSaveNotes = async () => {
    if (!selectedDay) return;

    try {
      await updateNotes.mutateAsync({
        weekNumber: Number(module.weekNumber),
        dayType: selectedDay,
        notes: editedNotes,
      });
      toast.success('Notes updated successfully');
      setShowNotesDialog(false);
      setSelectedDay(null);
      setEditedNotes('');
    } catch (error) {
      toast.error('Failed to update notes');
      console.error(error);
    }
  };

  const handleExportLesson = (dayType: 'monday' | 'friday') => {
    const completion = dayType === 'monday' ? mondayCompletion : fridayCompletion;
    if (!completion) {
      toast.error('This lesson has not been completed yet');
      return;
    }

    const lesson = dayType === 'monday' ? module.mondayLesson : module.fridayLesson;
    const date = new Date(completion.completedAt);

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      toast.error('Please allow pop-ups to export PDF');
      return;
    }

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>${lesson.title} - Notes</title>
          <style>
            body { font-family: Arial, sans-serif; max-width: 800px; margin: 40px auto; padding: 20px; color: #333; }
            h1 { color: #7C3AED; border-bottom: 3px solid #7C3AED; padding-bottom: 10px; margin-bottom: 30px; }
            .meta { color: #6B7280; font-size: 14px; margin-bottom: 20px; }
            .notes { margin-top: 20px; padding: 20px; border: 2px solid #E5E7EB; border-radius: 8px; line-height: 1.6; white-space: pre-wrap; }
            .no-notes { font-style: italic; color: #9CA3AF; }
            @media print { body { margin: 0; padding: 20px; } }
          </style>
        </head>
        <body>
          <h1>📚 ${lesson.title}</h1>
          <div class="meta">
            Week ${Number(module.weekNumber)} • ${dayType.charAt(0).toUpperCase() + dayType.slice(1)} • ${module.moduleName}<br>
            Completed: ${date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </div>
          <div class="notes">
            <strong>Notes:</strong><br><br>
            ${completion.notes || '<span class="no-notes">No notes recorded</span>'}
          </div>
        </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.onload = () => setTimeout(() => printWindow.print(), 250);
    toast.success('Opening print dialog...');
  };

  return (
    <Card
      className={`border-2 transition-all ${
        isCurrent
          ? 'border-[#DDB76F] bg-gradient-to-br from-[#FFF8E7] to-[#E8C391]/30 shadow-lg'
          : 'border-[#E8C391] bg-white hover:shadow-md'
      }`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center ${
                isCurrent ? 'bg-gradient-to-r from-amber-500 to-orange-500' : 'bg-orange-400'
              }`}>
                <span className="text-white font-bold text-sm md:text-base">{Number(module.weekNumber)}</span>
              </div>
              <div className="flex-1">
                <CardTitle className="text-base sm:text-lg md:text-xl leading-tight">{module.moduleName}</CardTitle>
              </div>
            </div>
            <CardDescription className="text-sm">
              60 min/week (30 min Monday + 30 min Friday)
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* Learning Objectives */}
        <div className="p-3 bg-white rounded-lg border border-[#E8C391]">
          <h4 className="font-semibold text-[#3E2723] mb-2 text-sm">Learning Objectives:</h4>
          <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
            {module.learningObjectives.map((obj, idx) => (
              <li key={idx}>{obj}</li>
            ))}
          </ul>
        </div>

        {/* Day switch + actions */}
        {(() => {
          const lesson = activeDay === 'monday' ? module.mondayLesson : module.fridayLesson;
          const completion = activeDay === 'monday' ? mondayCompletion : fridayCompletion;
          const pending = activeDay === 'monday' ? startMondayPending : startFridayPending;
          const onStart = activeDay === 'monday' ? onStartMonday : onStartFriday;
          return (
            <div className="space-y-3 pt-1">
              {/* Monday / Friday switch */}
              <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-[#F3EAD8] border border-[#E8C391]" role="tablist" aria-label="Choose lesson day">
                {(['monday', 'friday'] as const).map((day) => {
                  const done = day === 'monday' ? mondayCompletion : fridayCompletion;
                  const selected = activeDay === day;
                  return (
                    <button
                      key={day}
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveDay(day)}
                      className={`h-9 rounded-full text-sm font-semibold transition-colors ${
                        selected ? 'bg-white text-[#3E2723] shadow-sm' : 'text-[#8D6E63] hover:text-[#3E2723]'
                      }`}
                    >
                      {day === 'monday' ? 'Monday' : 'Friday'}{done ? ' ✅' : ''}
                    </button>
                  );
                })}
              </div>

              <p className="text-sm font-medium text-[#5D4037] leading-snug min-h-[2.5rem]">
                {lesson.title}
              </p>

              {/* Equal-size actions: plan first, present second */}
              <div className="grid grid-cols-2 gap-3">
                <Button
                  className="h-11 gap-2 font-semibold bg-[#DDB76F] hover:bg-[#E8C391] text-[#3E2723] shadow-sm"
                  onClick={() => setShowLessonPlan(activeDay)}
                >
                  📄 View lesson plan
                </Button>
                <Button
                  variant="outline"
                  className="h-11 gap-2 font-semibold border-2 border-orange-500 text-orange-700 hover:bg-orange-50 bg-white"
                  onClick={() => onStart(module.weekNumber)}
                  disabled={pending}
                >
                  ▶️ {pending ? 'Starting...' : 'Present lesson'}
                </Button>
              </div>

              {completion && (
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1 text-xs" onClick={() => handleViewNotes(activeDay)}>
                    👁️ View Notes
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 text-xs" onClick={() => handleExportLesson(activeDay)}>
                    📥 Export
                  </Button>
                </div>
              )}
              {completion?.notes && (
                <p className="text-xs text-gray-600 italic truncate" title={completion.notes}>
                  Note: {completion.notes}
                </p>
              )}
            </div>
          );
        })()}
      </CardContent>

      {/* Notes Dialog */}
      <Dialog open={showNotesDialog} onOpenChange={setShowNotesDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="text-2xl">Lesson Notes</DialogTitle>
            <DialogDescription className="text-base">
              {selectedDay && `Week ${Number(module.weekNumber)} • ${selectedDay.charAt(0).toUpperCase() + selectedDay.slice(1)} • ${module.moduleName}`}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="notes" className="text-base font-semibold">Notes</Label>
              <Textarea
                id="notes"
                placeholder="Add any observations, student reactions, or reminders for next time..."
                value={editedNotes}
                onChange={(e) => setEditedNotes(e.target.value)}
                className="min-h-[200px] text-base"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setShowNotesDialog(false);
                setSelectedDay(null);
                setEditedNotes('');
              }}
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleSaveNotes}
              disabled={updateNotes.isPending}
              className="bg-green-600 hover:bg-green-700"
            >
              ✏️
              {updateNotes.isPending ? 'Saving...' : 'Save Notes'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Printable Lesson Plan Modal */}
      {showLessonPlan && (
        <PrintableLessonPlan
          lesson={showLessonPlan === 'monday' ? module.mondayLesson : module.fridayLesson}
          module={module}
          dayType={showLessonPlan}
          lessonNumber={Number(module.weekNumber) * 2 - (showLessonPlan === 'monday' ? 1 : 0)}
          onClose={() => setShowLessonPlan(null)}
        />
      )}
    </Card>
  );
}
