import Link from "next/link"
import { Separator } from "@/components/ui/separator"
import { Github, Twitter, Rss } from "lucide-react"

const socialLinks = [
  { href: "https://github.com", icon: Github, label: "GitHub" },
  { href: "https://twitter.com", icon: Twitter, label: "Twitter" },
  { href: "/rss.xml", icon: Rss, label: "RSS" },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-muted/30 border-t">
      <div className="mx-auto max-w-4xl px-4 py-10">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-3">
            {socialLinks.map(({ href, icon: Icon, label }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Icon className="h-4 w-4" />
              </Link>
            ))}
          </div>
          <Separator className="sm:hidden" />
          <p className="text-muted-foreground text-sm">
            © {currentYear} DevLog. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
