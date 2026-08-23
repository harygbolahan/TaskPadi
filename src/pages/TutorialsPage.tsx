import * as React from "react"
import { GraduationCap, ExternalLink, PlayCircle, Loader2 } from "lucide-react"
import { motion, type Variants } from "framer-motion"

import { Card, CardContent } from "@/components/ui/Card"
import { tutorialsApi, type Tutorial } from "@/lib/api/tutorials"
import { toEmbedUrl } from "@/lib/videoEmbed"
import { toast } from "@/lib/ToastManager"
import { ApiError } from "@/lib/apiClient"

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.04,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 22,
    },
  },
}

function errorMessage(err: unknown): string {
  if (err instanceof ApiError) return err.message
  return "Something went wrong. Please try again."
}

function VideoBlock({ url, title }: { url: string; title: string }) {
  const embedSrc = toEmbedUrl(url)

  if (!embedSrc) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="flex aspect-video items-center justify-center gap-2 bg-muted text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
      >
        <PlayCircle className="size-5" /> Watch video <ExternalLink className="size-3.5" />
      </a>
    )
  }

  return (
    <div className="aspect-video bg-black">
      <iframe
        src={embedSrc}
        title={title}
        className="size-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}

function TutorialCard({ tutorial }: { tutorial: Tutorial }) {
  return (
    <motion.div variants={itemVariants}>
      <Card className="h-full overflow-hidden py-0">
        {tutorial.content_type === "video" && tutorial.media_url && (
          <VideoBlock url={tutorial.media_url} title={tutorial.title} />
        )}

        {tutorial.content_type === "image" && tutorial.media_url && (
          <img src={tutorial.media_url} alt={tutorial.title} className="aspect-video w-full object-cover" />
        )}

        <CardContent className="flex flex-col gap-1.5 px-4 py-4 sm:px-5">
          <h3 className="text-sm font-bold text-foreground">{tutorial.title}</h3>
          {tutorial.body && (
            <p
              className={
                tutorial.content_type === "text"
                  ? "whitespace-pre-line text-xs leading-relaxed text-muted-foreground sm:text-sm"
                  : "text-xs leading-relaxed text-muted-foreground"
              }
            >
              {tutorial.body}
            </p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}

export function TutorialsPage() {
  const [tutorials, setTutorials] = React.useState<Tutorial[]>([])
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const data = await tutorialsApi.listTutorials()
        if (!cancelled) setTutorials(data)
      } catch (err) {
        if (!cancelled) toast.error(errorMessage(err))
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    void load()
    return () => {
      cancelled = true
    }
  }, [])

  if (loading) {
    return (
      <div className="flex w-full items-center justify-center p-16">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-4 sm:p-6"
    >
      <motion.div variants={itemVariants}>
        <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
          <GraduationCap className="size-3.5" /> Guides & Walkthroughs
        </div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          Tutorials
        </h1>
        <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
          Guides and walkthroughs to help you get the most out of the platform.
        </p>
      </motion.div>

      {tutorials.length === 0 ? (
        <motion.div
          variants={itemVariants}
          className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border bg-card/50 p-16 text-center"
        >
          <div className="flex size-14 items-center justify-center rounded-2xl bg-muted">
            <GraduationCap className="size-7 text-muted-foreground" />
          </div>
          <div>
            <p className="text-sm font-bold text-foreground">No tutorials yet</p>
            <p className="mt-0.5 text-xs text-muted-foreground">Check back soon — guides and walkthroughs will appear here.</p>
          </div>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tutorials.map((t) => (
            <TutorialCard key={t.uuid} tutorial={t} />
          ))}
        </div>
      )}
    </motion.div>
  )
}
