"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Calendar, Clock, Globe, Shield, Bell } from "lucide-react"

const days = [
  { name: "Lundi", active: true },
  { name: "Mardi", active: true },
  { name: "Mercredi", active: true },
  { name: "Jeudi", active: true },
  { name: "Vendredi", active: true },
  { name: "Samedi", active: false },
  { name: "Dimanche", active: false },
]

const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00"
]

export default function AdminSettings() {
  return (
    <div className="space-y-10 max-w-5xl animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-brand-blue-deep dark:text-white tracking-tight">Paramètres</h1>
          <p className="text-lg text-brand-blue-muted dark:text-white/60 font-light">Configurez vos préférences de disponibilité et notifications.</p>
        </div>
        <Button className="bg-brand-yellow text-brand-blue-deep hover:bg-brand-yellow-dark font-bold px-8 h-12 rounded-xl shadow-lg">
          Sauvegarder tout
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">

        {/* Left Column: Opening Days */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-none shadow-xl bg-card">
            <CardHeader className="pb-4">
              <div className="w-10 h-10 rounded-lg bg-brand-yellow/10 flex items-center justify-center mb-2">
                <Calendar className="w-5 h-5 text-brand-yellow" />
              </div>
              <CardTitle className="text-xl font-bold">Disponibilité hebdomadaire</CardTitle>
              <CardDescription>Sélectionnez vos jours de travail.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {days.map((day) => (
                <div key={day.name} className="flex items-center justify-between py-2">
                  <Label htmlFor={day.name} className="text-base font-medium cursor-pointer">{day.name}</Label>
                  <Switch id={day.name} defaultChecked={day.active} className="data-[state=checked]:bg-brand-yellow" />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Time Slots and Other Settings */}
        <div className="lg:col-span-2 space-y-8">

          {/* Time Slots Card */}
          <Card className="border-none shadow-xl bg-card">
            <CardHeader className="pb-4">
              <div className="w-10 h-10 rounded-lg bg-brand-blue-deep/10 flex items-center justify-center mb-2">
                <Clock className="w-5 h-5 text-brand-blue-deep dark:text-white" />
              </div>
              <CardTitle className="text-xl font-bold">Créneaux de consultation</CardTitle>
              <CardDescription>Activez les horaires par défaut pour vos rendez-vous.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {timeSlots.map((slot) => (
                  <div key={slot} className="flex items-center justify-between p-4 rounded-xl border border-muted hover:border-brand-yellow/50 hover:bg-brand-yellow/5 transition-all group">
                    <span className="font-bold text-brand-blue-deep dark:text-white">{slot}</span>
                    <Switch id={slot} defaultChecked className="scale-75 data-[state=checked]:bg-brand-yellow" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Global Preferences */}
          <div className="grid sm:grid-cols-2 gap-6">
            <Card className="border-none shadow-xl bg-card">
              <CardHeader className="pb-4">
                <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center mb-2">
                  <Bell className="w-5 h-5 text-green-500" />
                </div>
                <CardTitle className="text-lg font-bold text-brand-blue-deep dark:text-white">Notifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-brand-blue-muted dark:text-white/40">
                <p>Recevoir une alerte par email pour chaque nouveau rendez-vous confirmé.</p>
                <div className="flex items-center justify-between pt-2">
                  <span className="font-medium text-brand-blue-deep dark:text-white">Email Alerte</span>
                  <Switch defaultChecked className="data-[state=checked]:bg-green-500" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
