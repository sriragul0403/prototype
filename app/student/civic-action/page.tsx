"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { 
  ArrowLeft,
  Hand,
  MapPin,
  User,
  Users,
  MessageSquare,
  Upload,
  CheckCircle,
  Shield,
  AlertTriangle,
  Sparkles
} from "lucide-react"
import Link from "next/link"

const problemTypes = [
  "Roads & Streets",
  "Water Supply",
  "Electricity",
  "Garbage & Cleanliness",
  "School Issues",
  "Health Services",
  "Safety Concerns",
  "Parks & Playgrounds",
  "Other"
]

const officials = [
  "Gram Pradhan / Sarpanch",
  "Municipal Officer",
  "Ward Councillor",
  "Block Development Officer",
  "Tehsildar",
  "District Collector",
  "School Principal",
  "Police Station",
  "Other Official"
]

const adultGuidance = [
  "Parent / Guardian",
  "Class Teacher",
  "School Principal",
  "Other Trusted Adult"
]

export default function CivicActionPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    problemType: "",
    problemDescription: "",
    location: "",
    officialContacted: "",
    adultHelper: "",
    whatYouLearned: "",
    howYouFelt: "",
    honestConfirmation: false,
    proofDescription: ""
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleSubmit = () => {
    setIsSubmitted(true)
  }

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.problemType && formData.problemDescription
      case 2:
        return formData.location && formData.officialContacted
      case 3:
        return formData.adultHelper
      case 4:
        return formData.whatYouLearned && formData.howYouFelt
      case 5:
        return formData.honestConfirmation
      default:
        return true
    }
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-chart-4/5 via-background to-primary/10 flex items-center justify-center p-4">
        <div className="bg-card rounded-3xl p-8 md:p-12 shadow-lg border border-border max-w-lg w-full text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
            <Sparkles className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Great Job, Young Citizen!
          </h1>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Your civic action has been recorded. Remember, being an active citizen means caring about your community. You are making a difference!
          </p>
          
          <div className="bg-primary/10 rounded-2xl p-4 mb-8">
            <p className="text-sm text-foreground">
              <strong>Note:</strong> Your teacher will review this action. Credits are for learning and encouragement, not for school marks!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/student/credits">
              <Button className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto">
                View My Credits
              </Button>
            </Link>
            <Link href="/student/dashboard">
              <Button variant="outline" className="rounded-full w-full sm:w-auto bg-transparent">
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-chart-4/5 via-background to-primary/10">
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
              <Hand className="w-5 h-5 text-chart-4" />
              <span className="font-bold text-foreground">My Civic Action</span>
            </div>

            <div className="w-24" />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 md:py-12 max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Step {step} of 5</span>
            <span className="text-sm text-muted-foreground">{Math.round((step / 5) * 100)}% Complete</span>
          </div>
          <div className="h-2 bg-border rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${(step / 5) * 100}%` }}
            />
          </div>
        </div>

        {/* Step 1: Problem Description */}
        {step === 1 && (
          <div className="bg-card rounded-3xl p-6 md:p-8 border border-border shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-chart-4/20 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-chart-4" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">What Problem Did You See?</h2>
                <p className="text-sm text-muted-foreground">Tell us about the community issue</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Type of Problem
                </label>
                <select
                  value={formData.problemType}
                  onChange={(e) => handleInputChange('problemType', e.target.value)}
                  className="w-full h-12 rounded-xl bg-muted border-0 px-4 text-foreground"
                >
                  <option value="">Select a problem type</option>
                  {problemTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Describe the Problem
                </label>
                <Textarea
                  value={formData.problemDescription}
                  onChange={(e) => handleInputChange('problemDescription', e.target.value)}
                  placeholder="Write in your own words what the problem is..."
                  className="rounded-xl bg-muted border-0 min-h-32 resize-none"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Tip: Be specific but simple. What did you see? Why is it a problem?
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Location & Official */}
        {step === 2 && (
          <div className="bg-card rounded-3xl p-6 md:p-8 border border-border shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">Where & Who?</h2>
                <p className="text-sm text-muted-foreground">Location and official you contacted</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Location of the Problem
                </label>
                <Input
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  placeholder="e.g., Near the main market, Ward 5"
                  className="h-12 rounded-xl bg-muted border-0"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Note: Do NOT write your home address. Just the general area is enough.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Which Official Did You Inform?
                </label>
                <select
                  value={formData.officialContacted}
                  onChange={(e) => handleInputChange('officialContacted', e.target.value)}
                  className="w-full h-12 rounded-xl bg-muted border-0 px-4 text-foreground"
                >
                  <option value="">Select an official</option>
                  {officials.map((official) => (
                    <option key={official} value={official}>{official}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Adult Guidance */}
        {step === 3 && (
          <div className="bg-card rounded-3xl p-6 md:p-8 border border-border shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">Adult Guidance</h2>
                <p className="text-sm text-muted-foreground">Who helped you with this action?</p>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-muted-foreground">
                Civic actions should always be done with adult supervision. Who helped you?
              </p>
              
              {adultGuidance.map((adult) => (
                <button
                  key={adult}
                  onClick={() => handleInputChange('adultHelper', adult)}
                  className={`w-full p-4 rounded-xl text-left transition-all ${
                    formData.adultHelper === adult
                      ? 'bg-primary/10 border-2 border-primary'
                      : 'bg-muted border-2 border-transparent hover:border-primary/30'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      formData.adultHelper === adult ? 'bg-primary text-primary-foreground' : 'bg-card'
                    }`}>
                      <User className="w-5 h-5" />
                    </div>
                    <span className="font-medium text-foreground">{adult}</span>
                    {formData.adultHelper === adult && (
                      <CheckCircle className="w-5 h-5 text-primary ml-auto" />
                    )}
                  </div>
                </button>
              ))}
            </div>

            {/* Safety Reminder */}
            <div className="mt-6 bg-accent/10 border border-accent/30 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">Safety Reminder:</strong> Never do civic actions alone. Always have a trusted adult with you!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Reflection */}
        {step === 4 && (
          <div className="bg-card rounded-3xl p-6 md:p-8 border border-border shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-secondary/50 rounded-xl flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-secondary-foreground" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">Your Reflection</h2>
                <p className="text-sm text-muted-foreground">What did you learn from this experience?</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  What did you learn from this civic action?
                </label>
                <Textarea
                  value={formData.whatYouLearned}
                  onChange={(e) => handleInputChange('whatYouLearned', e.target.value)}
                  placeholder="Write what you learned about government, citizenship, or your community..."
                  className="rounded-xl bg-muted border-0 min-h-28 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  How did you feel after taking action?
                </label>
                <Textarea
                  value={formData.howYouFelt}
                  onChange={(e) => handleInputChange('howYouFelt', e.target.value)}
                  placeholder="Were you happy, proud, nervous? Share your feelings..."
                  className="rounded-xl bg-muted border-0 min-h-28 resize-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Confirmation & Proof */}
        {step === 5 && (
          <div className="bg-card rounded-3xl p-6 md:p-8 border border-border shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">Final Step</h2>
                <p className="text-sm text-muted-foreground">Confirm and submit your action</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Optional Proof */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Proof of Action (Optional)
                </label>
                <div className="border-2 border-dashed border-border rounded-xl p-6 text-center">
                  <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground mb-2">
                    You can describe any proof you have (like a photo or receipt)
                  </p>
                  <Textarea
                    value={formData.proofDescription}
                    onChange={(e) => handleInputChange('proofDescription', e.target.value)}
                    placeholder="e.g., I have a photo of the complaint receipt..."
                    className="rounded-xl bg-muted border-0 min-h-20 resize-none mt-3"
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Proof is optional. Your teacher may ask to see it later.
                </p>
              </div>

              {/* Honesty Confirmation */}
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-5">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.honestConfirmation}
                    onChange={(e) => handleInputChange('honestConfirmation', e.target.checked)}
                    className="mt-1 w-5 h-5 rounded border-primary text-primary focus:ring-primary"
                  />
                  <div>
                    <p className="font-medium text-foreground">Honesty Promise</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      I confirm that everything I have written is true. I really did this civic action with an adult is guidance. I understand that being honest is more important than earning credits.
                    </p>
                  </div>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-8">
          {step > 1 ? (
            <Button
              variant="outline"
              onClick={() => setStep(step - 1)}
              className="rounded-full"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          ) : (
            <div />
          )}

          {step < 5 ? (
            <Button
              onClick={() => setStep(step + 1)}
              disabled={!isStepValid()}
              className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Continue
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={!isStepValid()}
              className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Submit Action
            </Button>
          )}
        </div>

        {/* Info Note */}
        <p className="text-center text-xs text-muted-foreground mt-6">
          Note: Credits are for learning and encouragement only, not for school marks. Teachers are responsible for evaluation.
        </p>
      </main>
    </div>
  )
}
