"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

interface NavigationProps {
  userName?: string
  onLogout: () => void
  isAuthenticated?: boolean
}

export function Navigation({ userName, onLogout, isAuthenticated }: NavigationProps) {
  return (
    <nav className="border-b bg-card sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link
          href={isAuthenticated ? "/dashboard" : "/"}
          className="text-xl font-bold text-primary flex items-center gap-2"
        >
          <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-xs">CD</span>
          </div>
          CarDetect
        </Link>

        <div className="flex items-center gap-4">
          {isAuthenticated && (
            <>
              <Link href="/dashboard" className="text-sm hover:text-primary">
                Dashboard
              </Link>
              <Link href="/history" className="text-sm hover:text-primary">
                History
              </Link>
            </>
          )}
          {userName && <span className="text-sm text-muted-foreground">{userName}</span>}
          {isAuthenticated && (
            <Button size="sm" variant="outline" onClick={onLogout}>
              Logout
            </Button>
          )}
        </div>
      </div>
    </nav>
  )
}
