import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTodo } from '../data/store';
import { validateTodoTitle } from '../validation/todo';

export function AddTodo() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [didAttemptSubmit, setDidAttemptSubmit] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const titleError = validateTodoTitle(title);
  const isValid = !titleError;
  const descriptionLength = description.length;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setDidAttemptSubmit(true);

    if (!isValid) {
      return;
    }

    try {
      await createTodo({ title: title.trim(), description: description.trim() });
      setSubmitStatus('success');
      navigate('/todos');
    } catch {
      setSubmitStatus('error');
    }
  }

  const titleMessage = useMemo(() => {
    if (didAttemptSubmit && titleError) {
      return titleError;
    }

    return 'Required. Keep it short and actionable (120 characters max).';
  }, [didAttemptSubmit, titleError]);

  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-9 md:px-8 md:py-12">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft size={17} />
        Back to tasks
      </button>

      <div className="mt-7 rounded-card border border-border bg-surface p-6 shadow-sm sm:p-8">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-accent text-primary">
            <CheckCircle2 size={21} />
          </span>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-ink">Add a task</h1>
            <p className="mt-1 text-sm text-muted">Give yourself one clear next step.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
          <div>
            <label htmlFor="todo-title" className="block text-sm font-semibold text-ink">
              Task title
            </label>
            <input
              id="todo-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              maxLength={120}
              placeholder="e.g. Prepare for Monday's meeting"
              className={`mt-2 w-full rounded-control border px-3.5 py-2.5 text-sm text-ink outline-none transition focus:ring-2 focus:ring-primary/20 ${
                didAttemptSubmit && titleError
                  ? 'border-danger focus:border-danger'
                  : 'border-border focus:border-primary'
              }`}
            />
            <p className={`mt-1.5 text-xs ${didAttemptSubmit && titleError ? 'text-danger' : 'text-muted'}`}>
              {titleMessage}
            </p>
          </div>

          <div>
            <label htmlFor="todo-description" className="block text-sm font-semibold text-ink">
              Description <span className="font-normal text-muted">(optional)</span>
            </label>
            <textarea
              id="todo-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              maxLength={280}
              rows={4}
              placeholder="Add a little context if it helps."
              className="mt-2 w-full resize-none rounded-control border border-border px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
            <p className="mt-1.5 text-right text-xs text-muted">{descriptionLength}/280</p>
          </div>

          {submitStatus === 'error' && (
            <p className="rounded-control bg-red-50 px-3 py-2 text-sm text-danger" role="alert">
              Your task could not be saved. Please try again.
            </p>
          )}
          {submitStatus === 'success' && (
            <p className="rounded-control bg-green-50 px-3 py-2 text-sm text-success" role="status">
              Task saved successfully.
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => navigate('/todos')}
              className="rounded-control border border-border px-4 py-2.5 text-sm font-semibold text-ink hover:bg-canvas"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isValid}
              className="rounded-control bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-45"
            >
              Save task
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
