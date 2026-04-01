type FormSubmitButtonProps = {
  loading: boolean;
  children: string;
  className?: string;
};

export function FormSubmitButton({
  loading,
  children,
  className = "",
}: FormSubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={loading}
      className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-brand px-4 py-3 text-sm font-semibold text-brand-foreground shadow-sm transition-all duration-200 hover:bg-brand-muted hover:shadow-md disabled:pointer-events-none disabled:opacity-60 motion-safe:active:scale-[0.98] sm:w-auto ${className}`}
    >
      {loading ? (
        <>
          <span
            className="size-4 animate-spin rounded-full border-2 border-brand-foreground/30 border-t-brand-foreground"
            aria-hidden
          />
          <span>Sending…</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
