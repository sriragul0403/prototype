"use client"

import { BookOpen, Heart } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-primary-foreground" />
                </div>
                <span className="font-bold text-lg">Civics for Young Citizens</span>
              </div>
              <p className="text-background/70 leading-relaxed max-w-md">
                Empowering young minds to understand their government and become active, responsible citizens of tomorrow.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-background/70">
                <li>
                  <Link href="/student" className="hover:text-background transition-colors">
                    Student Portal
                  </Link>
                </li>
                <li>
                  <button 
                    onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                    className="hover:text-background transition-colors"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="hover:text-background transition-colors"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            {/* Safety */}
            <div>
              <h4 className="font-bold mb-4">Safety First</h4>
              <ul className="space-y-2 text-background/70 text-sm">
                <li>Always involve a parent or teacher</li>
                <li>Never share personal information</li>
                <li>Learning is more important than marks</li>
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/50 text-sm">
              2024 Civics for Young Citizens. All rights reserved.
            </p>
            <p className="text-background/50 text-sm flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-destructive fill-destructive" /> for young learners
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
