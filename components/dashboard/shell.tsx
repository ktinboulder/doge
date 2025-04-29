import type React from "react"
import { cn } from "@/lib/utils"

interface DashboardShellProps extends React.HTMLAttributes<HTMLDivElement> {}

export function DashboardShell({ children, className, ...props }: DashboardShellProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex w-full flex-1 flex-col overflow-hidden">
        <div className="container grid items-start gap-4 py-6">
          <div className={cn("grid items-start gap-4", className)} {...props}>
            {children}
          </div>
        </div>
      </main>
    </div>
  )
}
