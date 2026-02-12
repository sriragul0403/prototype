"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Info,
  Map,
  Building2,
  Users,
  Shield,
  AlertTriangle,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TamilNaduMap } from "@/components/admin-map/tamil-nadu-map";

export default function LivePoliticsPage() {
  const [activeTab, setActiveTab] = useState("map");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" className="rounded-full">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-xl font-bold md:text-2xl">
                Public Administration Information
              </h1>
              <p className="text-sm text-muted-foreground">
                Tamil Nadu Government Officials Directory
              </p>
            </div>
          </div>
          <Badge variant="secondary" className="hidden md:flex">
            <Info className="mr-1 h-3 w-3" />
            For Public Awareness
          </Badge>
        </div>
      </header>

      {/* Important Notice */}
      <div className="mx-auto max-w-7xl px-4 py-4">
        <Alert className="border-primary/20 bg-primary/5">
          <Shield className="h-4 w-4" />
          <AlertTitle className="text-sm font-semibold">Important Notice</AlertTitle>
          <AlertDescription className="text-xs">
            This section provides factual, neutral information about government administrative
            positions for educational and public awareness purposes only. No political opinions,
            party affiliations, or promotional content is included.
          </AlertDescription>
        </Alert>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 pb-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-6 grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="map" className="flex items-center gap-2">
              <Map className="h-4 w-4" />
              <span className="hidden sm:inline">Map View</span>
            </TabsTrigger>
            <TabsTrigger value="about" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              <span className="hidden sm:inline">About</span>
            </TabsTrigger>
            <TabsTrigger value="structure" className="flex items-center gap-2">
              <Building2 className="h-4 w-4" />
              <span className="hidden sm:inline">Structure</span>
            </TabsTrigger>
          </TabsList>

          {/* Map View Tab */}
          <TabsContent value="map" className="mt-0">
            <Card className="overflow-hidden border-0 shadow-lg">
              <CardHeader className="border-b border-border bg-muted/30 pb-4">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Map className="h-5 w-5 text-primary" />
                      Tamil Nadu Administrative Map
                    </CardTitle>
                    <CardDescription className="mt-1">
                      Click on districts to zoom in, click on profile photos for official details
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      38 Districts
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      Interactive
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="h-[650px] w-full">
                  <TamilNaduMap />
                </div>
              </CardContent>
            </Card>

            {/* Legend */}
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <Card className="bg-muted/30">
                <CardContent className="flex items-center gap-3 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">District Collectors</p>
                    <p className="text-xs text-muted-foreground">
                      Chief administrative officers
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-muted/30">
                <CardContent className="flex items-center gap-3 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/30">
                    <Building2 className="h-5 w-5 text-secondary-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Municipal Officials</p>
                    <p className="text-xs text-muted-foreground">
                      City and town administrators
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-muted/30">
                <CardContent className="flex items-center gap-3 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/30">
                    <Map className="h-5 w-5 text-accent-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Block Officers</p>
                    <p className="text-xs text-muted-foreground">
                      Rural development heads
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* About Tab */}
          <TabsContent value="about" className="mt-0">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Info className="h-5 w-5 text-primary" />
                    About This Section
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    This interactive map displays publicly available information about
                    administrative officials in Tamil Nadu. The purpose is to help citizens
                    understand the government structure and identify relevant authorities for
                    their needs.
                  </p>
                  <div className="rounded-lg bg-muted/50 p-4">
                    <h4 className="mb-2 font-medium">What you will find here:</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                        Names and designations of administrative officials
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                        Their jurisdictions and responsibilities
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                        Administrative hierarchy and reporting structure
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                        Simple explanations of each role
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-amber-500" />
                    Important Guidelines
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
                    <h4 className="mb-2 font-medium text-amber-800">This section does NOT include:</h4>
                    <ul className="space-y-2 text-sm text-amber-700">
                      <li className="flex items-start gap-2">
                        <span className="font-bold">x</span>
                        Political party affiliations or symbols
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="font-bold">x</span>
                        Personal opinions or commentary
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="font-bold">x</span>
                        Achievement claims or promotional content
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="font-bold">x</span>
                        Election-related information
                      </li>
                    </ul>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    All information is presented in a neutral, factual manner for educational
                    purposes. For official and verified information, please visit the respective
                    government department websites.
                  </p>
                </CardContent>
              </Card>

              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle>Separation from Student Learning</CardTitle>
                </CardHeader>
                <CardContent>
                  <Alert className="border-blue-200 bg-blue-50">
                    <BookOpen className="h-4 w-4 text-blue-600" />
                    <AlertTitle className="text-blue-800">Note for Students</AlertTitle>
                    <AlertDescription className="text-blue-700">
                      This public information section is separate from the student learning
                      modules. The Learn Civics section contains educational content designed
                      specifically for students, while this section provides real-world
                      administrative data for general awareness.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Structure Tab */}
          <TabsContent value="about" className="mt-0">
            {/* This is handled by the about tab content above */}
          </TabsContent>

          <TabsContent value="structure" className="mt-0">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-primary" />
                  Administrative Structure of Tamil Nadu
                </CardTitle>
                <CardDescription>
                  Understanding the hierarchy of government administration
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Hierarchy Diagram */}
                  <div className="flex flex-col items-center gap-4">
                    {[
                      {
                        level: "State Government",
                        desc: "Chief Minister & Council of Ministers",
                        color: "bg-primary text-primary-foreground",
                      },
                      {
                        level: "Secretariat",
                        desc: "Principal Secretaries & Secretaries",
                        color: "bg-primary/80 text-primary-foreground",
                      },
                      {
                        level: "Department Heads",
                        desc: "Directors & Commissioners",
                        color: "bg-primary/60 text-primary-foreground",
                      },
                      {
                        level: "District Administration",
                        desc: "District Collectors (IAS Officers)",
                        color: "bg-secondary text-secondary-foreground",
                      },
                      {
                        level: "Sub-Division",
                        desc: "Sub-Collectors & Revenue Divisional Officers",
                        color: "bg-secondary/80 text-secondary-foreground",
                      },
                      {
                        level: "Local Bodies",
                        desc: "Municipal Commissioners, Town Panchayat EOs, BDOs",
                        color: "bg-muted text-foreground",
                      },
                    ].map((item, idx) => (
                      <motion.div
                        key={item.level}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="relative w-full max-w-md"
                      >
                        <div
                          className={`rounded-lg ${item.color} p-4 text-center shadow-md`}
                        >
                          <p className="font-semibold">{item.level}</p>
                          <p className="text-sm opacity-90">{item.desc}</p>
                        </div>
                        {idx < 5 && (
                          <div className="absolute -bottom-4 left-1/2 h-4 w-0.5 -translate-x-1/2 bg-border" />
                        )}
                      </motion.div>
                    ))}
                  </div>

                  {/* Key Roles Explanation */}
                  <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <div className="rounded-lg bg-muted/30 p-4">
                      <h4 className="mb-2 font-semibold">District Collector</h4>
                      <p className="text-sm text-muted-foreground">
                        The District Collector is the chief administrative and revenue officer
                        of a district. They coordinate all government departments at the
                        district level and are responsible for law and order, revenue
                        collection, and implementation of government schemes.
                      </p>
                    </div>
                    <div className="rounded-lg bg-muted/30 p-4">
                      <h4 className="mb-2 font-semibold">Municipal Commissioner</h4>
                      <p className="text-sm text-muted-foreground">
                        The Municipal Commissioner heads urban local bodies (Corporations and
                        Municipalities). They are responsible for civic administration
                        including water supply, sanitation, roads, and urban planning within
                        city limits.
                      </p>
                    </div>
                    <div className="rounded-lg bg-muted/30 p-4">
                      <h4 className="mb-2 font-semibold">Block Development Officer</h4>
                      <p className="text-sm text-muted-foreground">
                        The BDO is responsible for implementing rural development programs at
                        the block level. They coordinate with village panchayats and oversee
                        welfare schemes, agriculture extension, and rural infrastructure.
                      </p>
                    </div>
                    <div className="rounded-lg bg-muted/30 p-4">
                      <h4 className="mb-2 font-semibold">Town Panchayat Executive Officer</h4>
                      <p className="text-sm text-muted-foreground">
                        The Town Panchayat EO manages smaller urban areas that are not
                        classified as municipalities. They handle local civic services,
                        sanitation, and basic infrastructure for the town.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-6">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <p className="text-xs text-muted-foreground">
            Information provided for public awareness and educational purposes only.
            <br />
            For official information, please contact the respective government departments.
          </p>
          <div className="mt-4 flex justify-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                Back to Home
              </Button>
            </Link>
            <Link href="/student">
              <Button variant="ghost" size="sm">
                Student Portal
              </Button>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
