import { Link } from "react-router-dom"
import { ArrowRight, Globe } from "lucide-react"

import { Card } from "@/components/ui/Card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table"
import { TaskStatusBadge } from "@/components/TaskStatusBadge"
import { RECENT_TASKS } from "@/data/DashboardMock"
import { formatCurrency } from "@/lib/currency"
import { cn } from "@/lib/utils"

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
      <polygon points="10 15 15 12 10 9" />
    </svg>
  )
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  )
}

const PLATFORM_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  Instagram: InstagramIcon,
  YouTube: YoutubeIcon,
  Facebook: FacebookIcon,
  Twitter: TwitterIcon,
  Website: Globe,
}

const PLATFORM_TAG_STYLES: Record<string, string> = {
  Instagram:
    "bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-500/20",
  YouTube: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
  Facebook:
    "bg-blue-600/10 text-blue-600 dark:text-blue-400 border-blue-600/20",
  Twitter:
    "bg-neutral-800/10 text-neutral-800 dark:text-neutral-200 dark:bg-white/10 border-neutral-500/20",
  Website: "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20",
}

export function RecentTasksTable() {
  return (
    <Card className="relative overflow-hidden rounded-3xl border-0 p-0 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all duration-300 before:absolute before:top-0 before:right-0 before:left-0 before:h-[2.5px] before:rounded-t-3xl before:bg-linear-to-r before:from-primary/50 before:via-emerald-400/30 before:to-transparent hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.08)]">
      <div className="flex items-center justify-between p-4.5 pb-2 sm:p-5.5 sm:pb-3">
        <div>
          <h2 className="font-heading text-base font-bold text-foreground">
            Recent activity
          </h2>
          <p className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
            Activity logs
          </p>
        </div>
        <Link
          to="/my-tasks"
          className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-colors hover:text-primary/80"
        >
          View history <ArrowRight className="size-3" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-muted/30 bg-muted/20">
              <TableHead className="px-4 py-2.5 text-xs font-semibold sm:px-5 sm:py-3">
                Task description
              </TableHead>
              <TableHead className="hidden py-3 text-xs font-semibold sm:table-cell">
                Platform
              </TableHead>
              <TableHead className="py-3 text-xs font-semibold">
                Reward
              </TableHead>
              <TableHead className="py-3 text-xs font-semibold">
                Status
              </TableHead>
              <TableHead className="hidden px-5 py-3 text-xs font-semibold sm:table-cell">
                Date submitted
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {RECENT_TASKS.map((task) => {
              const IconComp = PLATFORM_ICONS[task.platform] || Globe
              const tagStyle =
                PLATFORM_TAG_STYLES[task.platform] ||
                "bg-muted text-muted-foreground"

              return (
                <TableRow
                  key={task.id}
                  className="group/row border-b border-border/30 transition-all last:border-0 hover:bg-muted/20"
                >
                  <TableCell className="max-w-[180px] truncate px-4 py-3 text-xs font-medium text-foreground/90 sm:max-w-none sm:px-5 sm:py-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[9px] tracking-tight text-muted-foreground select-none">
                        {task.id}
                      </span>
                      <span className="truncate">{task.title}</span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden py-3.5 sm:table-cell">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold",
                        tagStyle
                      )}
                    >
                      <IconComp className="size-3" />
                      {task.platform}
                    </span>
                  </TableCell>
                  <TableCell className="py-3.5 text-xs font-semibold whitespace-nowrap text-foreground">
                    {formatCurrency(task.reward)}
                  </TableCell>
                  <TableCell className="py-3.5">
                    <TaskStatusBadge status={task.status} />
                  </TableCell>
                  <TableCell className="hidden px-5 py-3.5 text-xs font-medium text-muted-foreground sm:table-cell">
                    {task.date}
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
    </Card>
  )
}
