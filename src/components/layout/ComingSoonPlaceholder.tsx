export function ComingSoonPlaceholder({ title }: { title: string }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">This page is coming soon.</p>
    </div>
  )
}
