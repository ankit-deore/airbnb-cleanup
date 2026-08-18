"use client"

import * as React from "react"
import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Upload, CheckCircle2, MapPin, User, Calendar, Image as ImageIcon, Share } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

const PROPERTIES = ["The Alpine Glass House", "Lakeside Cottage", "Downtown Loft"]

const CHECKLIST = [
  {
    id: "bedrooms",
    title: "Bedrooms & Living",
    items: [
      { id: "b1", label: "Stripped & remade bed sheets" },
      { id: "b2", label: "Vacuumed floor" },
      { id: "b3", label: "Wiped surfaces" },
      { id: "b4", label: "Checked TV remote batteries" },
    ]
  },
  {
    id: "bathrooms",
    title: "Bathrooms",
    items: [
      { id: "ba1", label: "Sanitized toilet/sink" },
      { id: "ba2", label: "Replaced towel stack" },
      { id: "ba3", label: "Restocked shampoo/soap" },
    ]
  },
  {
    id: "kitchen",
    title: "Kitchen & Patio",
    items: [
      { id: "k1", label: "Emptied fridge" },
      { id: "k2", label: "Ran dishwasher" },
      { id: "k3", label: "Emptied all trash bags" },
      { id: "k4", label: "Locked patio door" },
    ]
  }
]

const PHOTO_REQUIREMENTS = [
  { id: "p1", label: "Master Bedroom Bed Setup" },
  { id: "p2", label: "Bathroom Cleanliness" },
  { id: "p3", label: "Kitchen Counter & Sink" },
  { id: "p4", label: "Trash Removed (Outside Bins)" },
]

export default function TurnoverProofApp() {
  const [property, setProperty] = useState(PROPERTIES[0])
  const [cleanerName, setCleanerName] = useState("")
  
  // Checklist state: record of checked item ids
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set())
  
  // Photo state: map of photo id to object URL
  const [photos, setPhotos] = useState<Record<string, string>>({})
  
  const [isReportOpen, setIsReportOpen] = useState(false)
  const [reportDate, setReportDate] = useState("")

  const totalTasks = CHECKLIST.reduce((acc, section) => acc + section.items.length, 0)
  const totalPhotos = PHOTO_REQUIREMENTS.length
  
  const completedTasks = checkedItems.size
  const completedPhotos = Object.keys(photos).length
  
  const totalItems = totalTasks + totalPhotos
  const completedItems = completedTasks + completedPhotos
  
  const progressPercent = Math.round((completedItems / totalItems) * 100)
  const isComplete = progressPercent === 100

  const handleCheck = (id: string) => {
    setCheckedItems(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>, id: string) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      const url = URL.createObjectURL(file)
      setPhotos(prev => ({ ...prev, [id]: url }))
    }
  }

  const handleSubmit = () => {
    const now = new Date()
    const formattedDate = now.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    const formattedTime = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
    setReportDate(`${formattedDate} - ${formattedTime}`)
    setIsReportOpen(true)
  }

  return (
    <div className="min-h-screen bg-background pb-20 sm:pb-0">
      <div className="mx-auto max-w-md sm:border-x sm:border-border sm:bg-card sm:min-h-screen sm:shadow-sm relative overflow-hidden">
        
        {/* Header Section */}
        <div className="sticky top-0 z-10 bg-background sm:bg-card border-b border-border p-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-xl font-bold tracking-tight text-foreground">Property Turnover Verification</h1>
              <p className="text-xs text-muted-foreground mt-0.5">Complete tasks & upload proof for your shift</p>
            </div>
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 shrink-0 ml-2">Active Shift</Badge>
          </div>

          <div className="space-y-3 mb-4">
            <div className="flex items-center space-x-2 bg-secondary/50 rounded-lg p-2 border border-border/50">
              <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
              <select 
                className="bg-transparent border-none text-sm font-medium focus:ring-0 w-full text-foreground outline-none"
                value={property}
                onChange={e => setProperty(e.target.value)}
              >
                {PROPERTIES.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div className="flex items-center space-x-2 bg-secondary/50 rounded-lg p-2 border border-border/50">
              <User className="h-4 w-4 text-muted-foreground shrink-0" />
              <input 
                type="text" 
                placeholder="Cleaner Name (e.g., Jane Doe)" 
                className="bg-transparent border-none text-sm w-full outline-none placeholder:text-muted-foreground text-foreground"
                value={cleanerName}
                onChange={e => setCleanerName(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-muted-foreground">Completion Progress</span>
              <span className="text-primary">{progressPercent}%</span>
            </div>
            <Progress value={progressPercent} className="h-2.5" />
          </div>
        </div>

        {/* Main Content */}
        <div className="p-4 space-y-6 pb-28">
          
          {/* Inspection Checklist */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Turnover Inspection</h2>
              <Badge variant="secondary" className="text-xs">{completedTasks}/{totalTasks} Tasks</Badge>
            </div>
            
            <div className="space-y-4">
              {CHECKLIST.map((section) => (
                <Card key={section.id} className="overflow-hidden border-border/50 bg-card">
                  <div className="bg-secondary/30 px-4 py-2 border-b border-border/50">
                    <h3 className="text-sm font-semibold text-foreground">{section.title}</h3>
                  </div>
                  <CardContent className="p-0">
                    <ul className="divide-y divide-border/50">
                      {section.items.map((item) => (
                        <li key={item.id} className="flex items-center space-x-3 p-4 transition-colors hover:bg-secondary/20">
                          <Checkbox 
                            id={item.id} 
                            checked={checkedItems.has(item.id)}
                            onCheckedChange={() => handleCheck(item.id)}
                            className="h-5 w-5 rounded-full data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                          />
                          <label 
                            htmlFor={item.id} 
                            className={cn(
                              "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex-1 cursor-pointer transition-all",
                              checkedItems.has(item.id) ? "text-muted-foreground line-through decoration-primary/50" : "text-foreground"
                            )}
                          >
                            {item.label}
                          </label>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Photo Proof Upload */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Photo Verification</h2>
              <Badge variant="secondary" className="text-xs">{completedPhotos}/{totalPhotos} Photos</Badge>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {PHOTO_REQUIREMENTS.map((req) => (
                <div key={req.id} className="relative group">
                  <input
                    type="file"
                    accept="image/*"
                    id={`photo-${req.id}`}
                    className="hidden"
                    onChange={(e) => handlePhotoUpload(e, req.id)}
                  />
                  <label 
                    htmlFor={`photo-${req.id}`}
                    className={cn(
                      "flex flex-col items-center justify-center text-center p-4 h-32 rounded-xl border-2 border-dashed transition-all cursor-pointer overflow-hidden relative",
                      photos[req.id] ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 bg-secondary/10"
                    )}
                  >
                    {photos[req.id] ? (
                      <>
                        <img src={photos[req.id]} alt={req.label} className="absolute inset-0 w-full h-full object-cover opacity-80" />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          <CheckCircle2 className="h-8 w-8 text-primary drop-shadow-md" />
                        </div>
                      </>
                    ) : (
                      <div className="flex flex-col items-center space-y-2 text-muted-foreground">
                        <Upload className="h-6 w-6" />
                        <span className="text-xs font-medium">{req.label}</span>
                      </div>
                    )}
                  </label>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* Submit Button Sticky Footer */}
        <div className="fixed sm:absolute bottom-0 left-0 right-0 p-4 bg-background/80 sm:bg-card/80 backdrop-blur-md border-t border-border z-20">
          <Button 
            className="w-full h-12 text-base font-semibold shadow-lg shadow-primary/20 transition-all"
            disabled={!isComplete || !cleanerName.trim()}
            onClick={handleSubmit}
          >
            {isComplete && cleanerName.trim() ? "Submit Turnover Report" : "Complete checklist & photos to submit"}
          </Button>
        </div>

        {/* Verification Certificate Modal */}
        <Dialog open={isReportOpen} onOpenChange={setIsReportOpen}>
          <DialogContent className="sm:max-w-md p-0 overflow-hidden border-none shadow-2xl bg-slate-900 text-slate-50">
            <div className="bg-emerald-600 p-6 flex flex-col items-center justify-center text-center space-y-3">
              <div className="h-16 w-16 rounded-full bg-white flex items-center justify-center shadow-inner">
                <CheckCircle2 className="h-10 w-10 text-emerald-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Turnover Verified</h2>
                <p className="text-emerald-100 text-sm font-medium">Timestamped & Secured</p>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="space-y-2 border-b border-slate-800 pb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Property</span>
                  <span className="font-semibold text-right">{property}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Cleaner</span>
                  <span className="font-semibold text-right">{cleanerName}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Completed At</span>
                  <span className="font-semibold text-right text-emerald-400">{reportDate}</span>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-medium text-slate-300">Verified Photos</h4>
                <div className="grid grid-cols-4 gap-2">
                  {PHOTO_REQUIREMENTS.map(req => (
                    <div key={req.id} className="aspect-square rounded-md overflow-hidden bg-slate-800 relative group border border-slate-700">
                      {photos[req.id] ? (
                        <img src={photos[req.id]} alt={req.label} className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon className="h-4 w-4 text-slate-600 m-auto mt-4" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <Button 
                className="w-full h-12 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold"
                onClick={() => {
                  navigator.clipboard.writeText(`Report: ${property} | ${cleanerName} | ${reportDate}`);
                  alert("Report link copied to clipboard!");
                }}
              >
                <Share className="mr-2 h-4 w-4" /> Share Report with Host
              </Button>
            </div>
          </DialogContent>
        </Dialog>
        
      </div>
    </div>
  )
}
