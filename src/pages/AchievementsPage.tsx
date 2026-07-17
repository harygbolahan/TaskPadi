import { Flame, Gift, Trophy } from "lucide-react"

import { Badge } from "@/components/ui/Badge"
import { Card } from "@/components/ui/Card"
import { Progress } from "@/components/ui/Progress"
import { BADGES, MONTHLY_MILESTONES, PROFILE_PROGRESS } from "@/data/Achievements"
import { cn } from "@/lib/utils"

export function AchievementsPage() {
  const xpPercent = Math.round(
    (PROFILE_PROGRESS.xp / PROFILE_PROGRESS.xpForNextLevel) * 100
  )

  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold">Achievements</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Level up, collect badges, and unlock bonus rewards.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="rounded-2xl bg-primary p-5 text-primary-foreground">
          <div className="flex items-center gap-2">
            <Trophy className="size-5" />
            <p className="text-sm opacity-80">Current level</p>
          </div>
          <p className="mt-2 text-3xl font-semibold">Level {PROFILE_PROGRESS.level}</p>
          <Progress
            value={xpPercent}
            className="mt-4 **:data-[slot=progress-track]:bg-primary-foreground/20 **:data-[slot=progress-indicator]:bg-primary-foreground"
          />
          <p className="mt-2 text-xs opacity-80">
            {PROFILE_PROGRESS.xp} / {PROFILE_PROGRESS.xpForNextLevel} XP
          </p>
        </Card>

        <Card className="rounded-2xl p-5">
          <div className="flex items-center gap-2">
            <Flame className="size-5 text-primary" />
            <p className="text-sm text-muted-foreground">Current streak</p>
          </div>
          <p className="mt-2 text-3xl font-semibold">{PROFILE_PROGRESS.currentStreak} days</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Longest streak: {PROFILE_PROGRESS.longestStreak} days
          </p>
        </Card>

        <Card className="rounded-2xl p-5">
          <div className="flex items-center gap-2">
            <Gift className="size-5 text-primary" />
            <p className="text-sm text-muted-foreground">Badges earned</p>
          </div>
          <p className="mt-2 text-3xl font-semibold">
            {BADGES.filter((b) => b.earned).length}/{BADGES.length}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">Keep completing tasks to unlock more</p>
        </Card>
      </div>

      <Card className="rounded-2xl p-5">
        <h2 className="font-heading text-lg font-medium">Badges</h2>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {BADGES.map((badge) => (
            <div
              key={badge.id}
              className={cn(
                "flex flex-col items-center gap-2 rounded-xl border border-border p-4 text-center",
                !badge.earned && "opacity-40"
              )}
            >
              <div
                className={cn(
                  "flex size-12 items-center justify-center rounded-full bg-muted",
                  badge.earned && "bg-primary/10 text-primary"
                )}
              >
                <badge.icon className="size-6" />
              </div>
              <p className="text-sm font-medium">{badge.title}</p>
              <p className="text-xs text-muted-foreground">{badge.description}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card className="rounded-2xl p-5">
        <h2 className="font-heading text-lg font-medium">Monthly milestones</h2>
        <div className="mt-4 flex flex-col gap-3">
          {MONTHLY_MILESTONES.map((milestone) => (
            <div
              key={milestone.id}
              className="flex items-center justify-between rounded-xl border border-border p-4"
            >
              <div>
                <p className="text-sm font-medium">{milestone.title}</p>
                {milestone.achievedDate ? (
                  <p className="text-xs text-muted-foreground">
                    Achieved {milestone.achievedDate}
                  </p>
                ) : (
                  <p className="text-xs text-muted-foreground">Not yet achieved</p>
                )}
              </div>
              <Badge variant={milestone.achievedDate ? "default" : "outline"}>
                +${milestone.reward.toFixed(2)}
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
