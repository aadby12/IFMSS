type FormSuccessPanelProps = {
  title: string;
  body: string;
  onReset: () => void;
  resetLabel?: string;
};

export function FormSuccessPanel({
  title,
  body,
  onReset,
  resetLabel = "Send another",
}: FormSuccessPanelProps) {
  return (
    <div
      className="rounded-xl border border-brand/25 bg-brand/5 p-6 text-center sm:p-8"
      role="status"
      aria-live="polite"
    >
      <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-brand/15 text-brand">
        <svg
          className="size-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{body}</p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground shadow-sm transition-colors hover:bg-background"
      >
        {resetLabel}
      </button>
    </div>
  );
}
