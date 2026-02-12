"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { 
  ArrowLeft,
  Search,
  MapPin,
  AlertCircle,
  User,
  Shield,
  ChevronRight,
  RotateCcw,
  CheckCircle
} from "lucide-react"
import Link from "next/link"

const problemTypes = [
  { id: "roads", label: "Roads & Streets", icon: "road", description: "Potholes, broken roads, traffic signals" },
  { id: "water", label: "Water Supply", icon: "water", description: "No water, dirty water, leaking pipes" },
  { id: "electricity", label: "Electricity", icon: "electric", description: "Power cuts, broken streetlights" },
  { id: "garbage", label: "Garbage & Cleanliness", icon: "trash", description: "Garbage collection, dirty areas" },
  { id: "school", label: "School Issues", icon: "school", description: "School facilities, safety concerns" },
  { id: "health", label: "Health Services", icon: "health", description: "Hospital services, health camps" },
  { id: "safety", label: "Safety Concerns", icon: "safety", description: "Unsafe areas, security issues" },
  { id: "parks", label: "Parks & Playgrounds", icon: "park", description: "Park maintenance, playground equipment" }
]

const areaTypes = [
  { id: "village", label: "Village / Rural Area", description: "Gram Panchayat area" },
  { id: "town", label: "Town / Small City", description: "Municipality or Nagar Panchayat" },
  { id: "city", label: "Large City", description: "Municipal Corporation area" }
]

interface OfficialInfo {
  title: string
  role: string
  responsibilities: string[]
  howToApproach: string[]
}

const officialDatabase: Record<string, Record<string, OfficialInfo>> = {
  village: {
    roads: {
      title: "Gram Pradhan / Sarpanch",
      role: "Head of the Village Panchayat",
      responsibilities: [
        "Maintains village roads and streets",
        "Manages village development funds",
        "Coordinates with district officials"
      ],
      howToApproach: [
        "Visit the Gram Panchayat office with a parent or teacher",
        "Write a simple letter describing the problem",
        "Attend Gram Sabha meetings with your family"
      ]
    },
    water: {
      title: "Gram Pradhan / Jal Samiti",
      role: "Village Water Committee",
      responsibilities: [
        "Manages village water supply",
        "Maintains hand pumps and wells",
        "Ensures water quality"
      ],
      howToApproach: [
        "Talk to your parents about the issue first",
        "Visit the Panchayat office with an adult",
        "Join community meetings about water"
      ]
    },
    default: {
      title: "Gram Pradhan / Sarpanch",
      role: "Head of Village Panchayat",
      responsibilities: [
        "Overall village development",
        "Resolving local issues",
        "Connecting with higher authorities"
      ],
      howToApproach: [
        "Discuss with parents or teachers first",
        "Visit Panchayat office with an adult",
        "Write a formal complaint if needed"
      ]
    }
  },
  town: {
    roads: {
      title: "Municipal Chairperson / Road Department",
      role: "Town Municipality Official",
      responsibilities: [
        "Maintains town roads and footpaths",
        "Repairs potholes and damaged roads",
        "Manages traffic signals and signs"
      ],
      howToApproach: [
        "Visit the Nagar Panchayat/Municipality office",
        "File a written complaint with your parent",
        "Use the municipal helpline number"
      ]
    },
    water: {
      title: "Public Health Engineering Department",
      role: "Town Water Supply Officer",
      responsibilities: [
        "Manages town water supply system",
        "Ensures clean drinking water",
        "Repairs water pipelines"
      ],
      howToApproach: [
        "Call the water helpline with your parent",
        "Visit PHE office with an adult",
        "File a written complaint"
      ]
    },
    default: {
      title: "Municipal Chairperson",
      role: "Head of Town Municipality",
      responsibilities: [
        "Overall town development",
        "Managing civic services",
        "Addressing citizen complaints"
      ],
      howToApproach: [
        "Visit municipality with a parent",
        "File complaints through proper channels",
        "Attend public meetings with family"
      ]
    }
  },
  city: {
    roads: {
      title: "Municipal Commissioner / PWD",
      role: "City Public Works Department",
      responsibilities: [
        "Maintains city roads and highways",
        "Manages major infrastructure",
        "Handles traffic management"
      ],
      howToApproach: [
        "Use the city corporation helpline",
        "File online complaint with parent help",
        "Visit ward office with an adult"
      ]
    },
    water: {
      title: "Water Supply Board / Jal Nigam",
      role: "City Water Authority",
      responsibilities: [
        "City-wide water supply management",
        "Water quality monitoring",
        "Pipeline maintenance"
      ],
      howToApproach: [
        "Call water board helpline",
        "File online complaint with parent",
        "Visit local water board office"
      ]
    },
    garbage: {
      title: "Municipal Corporation - Sanitation Dept",
      role: "City Cleanliness Officer",
      responsibilities: [
        "Garbage collection and disposal",
        "Street cleaning and sweeping",
        "Waste management"
      ],
      howToApproach: [
        "Use Swachh Bharat app with parent help",
        "Call sanitation helpline",
        "Report to ward sanitation officer"
      ]
    },
    default: {
      title: "Municipal Corporation Ward Officer",
      role: "Your Local Ward Representative",
      responsibilities: [
        "Handles local area issues",
        "Connects citizens with departments",
        "Manages ward development"
      ],
      howToApproach: [
        "Find your ward officer with parent help",
        "Visit ward office with an adult",
        "Use city helpline for guidance"
      ]
    }
  }
}

export default function FindOfficialPage() {
  const [step, setStep] = useState<'problem' | 'area' | 'result'>('problem')
  const [selectedProblem, setSelectedProblem] = useState<string | null>(null)
  const [selectedArea, setSelectedArea] = useState<string | null>(null)

  const getOfficialInfo = (): OfficialInfo | null => {
    if (!selectedArea || !selectedProblem) return null
    const areaOfficials = officialDatabase[selectedArea]
    return areaOfficials[selectedProblem] || areaOfficials.default
  }

  const handleProblemSelect = (problemId: string) => {
    setSelectedProblem(problemId)
    setStep('area')
  }

  const handleAreaSelect = (areaId: string) => {
    setSelectedArea(areaId)
    setStep('result')
  }

  const handleReset = () => {
    setStep('problem')
    setSelectedProblem(null)
    setSelectedArea(null)
  }

  const officialInfo = getOfficialInfo()

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent/5 via-background to-primary/10">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link 
              href="/student/dashboard"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Back to Dashboard</span>
            </Link>
            
            <div className="flex items-center gap-2">
              <Search className="w-5 h-5 text-accent" />
              <span className="font-bold text-foreground">Find Correct Official</span>
            </div>

            <div className="w-24" />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 md:py-12 max-w-4xl">
        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className={`flex items-center gap-2 ${step === 'problem' ? 'text-accent' : 'text-primary'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              step === 'problem' ? 'bg-accent text-accent-foreground' : 'bg-primary text-primary-foreground'
            }`}>
              {step !== 'problem' ? <CheckCircle className="w-5 h-5" /> : '1'}
            </div>
            <span className="hidden sm:inline text-sm font-medium">Problem</span>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
          <div className={`flex items-center gap-2 ${
            step === 'area' ? 'text-accent' : step === 'result' ? 'text-primary' : 'text-muted-foreground'
          }`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              step === 'area' ? 'bg-accent text-accent-foreground' : 
              step === 'result' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}>
              {step === 'result' ? <CheckCircle className="w-5 h-5" /> : '2'}
            </div>
            <span className="hidden sm:inline text-sm font-medium">Location</span>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
          <div className={`flex items-center gap-2 ${step === 'result' ? 'text-accent' : 'text-muted-foreground'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              step === 'result' ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'
            }`}>
              3
            </div>
            <span className="hidden sm:inline text-sm font-medium">Result</span>
          </div>
        </div>

        {/* Problem Selection */}
        {step === 'problem' && (
          <div>
            <div className="text-center mb-8">
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                What type of problem do you want to report?
              </h1>
              <p className="text-muted-foreground">
                Select the category that best matches your community issue
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {problemTypes.map((problem) => (
                <button
                  key={problem.id}
                  onClick={() => handleProblemSelect(problem.id)}
                  className="bg-card rounded-2xl p-5 border-2 border-border hover:border-accent/50 transition-all text-left group hover:shadow-lg"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                      <AlertCircle className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1 group-hover:text-accent transition-colors">
                        {problem.label}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {problem.description}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Area Selection */}
        {step === 'area' && (
          <div>
            <div className="text-center mb-8">
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                Where is this problem located?
              </h1>
              <p className="text-muted-foreground">
                Select the type of area where you live
              </p>
            </div>

            <div className="grid gap-4 max-w-xl mx-auto">
              {areaTypes.map((area) => (
                <button
                  key={area.id}
                  onClick={() => handleAreaSelect(area.id)}
                  className="bg-card rounded-2xl p-6 border-2 border-border hover:border-primary/50 transition-all text-left group hover:shadow-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                      <MapPin className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                        {area.label}
                      </h3>
                      <p className="text-muted-foreground">
                        {area.description}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-6 text-center">
              <Button
                variant="ghost"
                onClick={() => setStep('problem')}
                className="text-muted-foreground"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Problems
              </Button>
            </div>
          </div>
        )}

        {/* Result */}
        {step === 'result' && officialInfo && (
          <div>
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                <CheckCircle className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                Here is who can help!
              </h1>
            </div>

            {/* Official Card */}
            <div className="bg-card rounded-3xl p-6 md:p-8 border border-border shadow-lg mb-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center flex-shrink-0">
                  <User className="w-8 h-8 text-primary-foreground" />
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl font-bold text-foreground">
                    {officialInfo.title}
                  </h2>
                  <p className="text-primary font-medium">
                    {officialInfo.role}
                  </p>
                </div>
              </div>

              {/* Responsibilities */}
              <div className="mb-6">
                <h3 className="font-bold text-foreground mb-3">What they do:</h3>
                <ul className="space-y-2">
                  {officialInfo.responsibilities.map((resp, index) => (
                    <li key={index} className="flex items-start gap-2 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* How to Approach */}
              <div className="bg-muted/50 rounded-2xl p-5">
                <h3 className="font-bold text-foreground mb-3">How to approach them:</h3>
                <ul className="space-y-2">
                  {officialInfo.howToApproach.map((approach, index) => (
                    <li key={index} className="flex items-start gap-2 text-muted-foreground">
                      <span className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-xs font-bold text-primary flex-shrink-0">
                        {index + 1}
                      </span>
                      <span>{approach}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Safety Warning */}
            <div className="bg-accent/10 border border-accent/30 rounded-2xl p-5 mb-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-2">Important Safety Rules!</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>Always go with a parent, teacher, or trusted adult</li>
                    <li>Never share your personal address or phone number alone</li>
                    <li>Be polite and patient when talking to officials</li>
                    <li>If you feel uncomfortable, leave with your adult immediately</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="outline"
                onClick={handleReset}
                className="rounded-full bg-transparent"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Search Again
              </Button>
              <Link href="/student/civic-action">
                <Button className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto">
                  Record Civic Action
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
