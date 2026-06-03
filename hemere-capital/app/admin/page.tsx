"use client"

import React from "react"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Calendar,
  Clock,
  MessageSquare,
  TrendingUp,
  Shield,
  Building,
  MoreVertical,
  Mail,
  Phone,
  MapPin,
  User,
  PiggyBank,
  Search,
  X
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"

// --- Mock Data enriched from source forms ---

const appointments = [
  {
    id: "1",
    client: {
      name: "Jean Dupont",
      email: "j.dupont@gmail.com",
      phone: "06 12 34 56 78",
      avatar: "JD"
    },
    date: "12 Mai 2026",
    time: "10:30",
    service: "Optimisation fiscale",
    status: "Confirmé",
  },
  {
    id: "2",
    client: {
      name: "Marie Curie",
      email: "m.curie@lab.fr",
      phone: "07 89 45 12 36",
      avatar: "MC"
    },
    date: "12 Mai 2026",
    time: "14:00",
    service: "Placements immobiliers",
    status: "En attente",
  },
]

const simulations = [
  {
    id: "s1",
    client: {
      name: "Robert Fox",
      email: "robert@fox.com",
      phone: "06 55 44 33 22",
      avatar: "RF"
    },
    objective: "Réduire mes impôts",
    income: "Entre 6 000€ et 10 000€ / an", // Matches Quizz options
    age: "45 ans",
    residence: "Propriétaire",
    zipcode: "69003",
    date: "Aujourd'hui, 11:45",
    icon: Shield,
  },
  {
    id: "s2",
    client: {
      name: "Esther Howard",
      email: "esther@howard.co",
      phone: "06 11 22 33 44",
      avatar: "EH"
    },
    objective: "Préparer ma retraite",
    income: "Plus 10 000€ / an",
    age: "52 ans",
    residence: "Locataire",
    zipcode: "75008",
    date: "Hier, 15:20",
    icon: PiggyBank,
  },
]

const messages = [
  {
    id: "m1",
    client: {
      name: "Alice Johnson",
      email: "alice@j.com",
      phone: "06 01 02 03 04",
      avatar: "AJ"
    },
    message: "Bonjour, je souhaiterais avoir plus d'informations sur vos services d'accompagnement pour la transmission de patrimoine familial.",
    date: "Il y a 2h",
  },
  {
    id: "m2",
    client: {
      name: "Bob Smith",
      email: "bob@smith.fr",
      phone: "07 10 20 30 40",
      avatar: "BS"
    },
    message: "Je cherche un expert pour optimiser mon patrimoine financier avant mon départ en retraite prévu l'année prochaine.",
    date: "Hier",
  },
]

export default function AdminDashboard() {
  const [searchQuery, setSearchQuery] = React.useState("")

  const filteredAppointments = appointments.filter(apt =>
    apt.client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    apt.client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    apt.service.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredSimulations = simulations.filter(sim =>
    sim.client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    sim.client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    sim.objective.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredMessages = messages.filter(msg =>
    msg.client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    msg.client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    msg.message.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-8 animate-in fade-in duration-700">

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold text-brand-blue-deep dark:text-white tracking-tight">Gestion des Flux</h1>
          <p className="text-lg text-brand-blue-muted dark:text-white/60 font-light italic">Données issues des formulaires du site.</p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-blue-muted group-focus-within:text-brand-yellow transition-colors" />
          <Input
            placeholder="Rechercher un client, un service..."
            className="pl-12 h-14 rounded-xl border-white/10 bg-muted/30 focus:bg-background transition-all text-base"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-muted rounded-full transition-colors"
            >
              <X className="w-4 h-4 text-brand-blue-muted" />
            </button>
          )}
        </div>
      </div>

      <Tabs defaultValue="appointments" className="w-full">
        <TabsList className="bg-muted/30 p-1.5 h-14 rounded-xl mb-8 border border-white/5 inline-flex w-auto">
          <TabsTrigger
            value="appointments"
            className="rounded-md px-8 h-full data-[state=active]:bg-brand-yellow data-[state=active]:text-brand-blue-deep data-[state=active]:shadow-sm font-bold transition-all text-sm"
          >
            <Calendar className="w-4 h-4 mr-2.5" />
            Rendez-vous ({filteredAppointments.length})
          </TabsTrigger>
          <TabsTrigger
            value="simulations"
            className="rounded-md px-8 h-full data-[state=active]:bg-brand-yellow data-[state=active]:text-brand-blue-deep data-[state=active]:shadow-sm font-bold transition-all text-sm"
          >
            <TrendingUp className="w-4 h-4 mr-2.5" />
            Simulations ({filteredSimulations.length})
          </TabsTrigger>
          <TabsTrigger
            value="messages"
            className="rounded-md px-8 h-full data-[state=active]:bg-brand-yellow data-[state=active]:text-brand-blue-deep data-[state=active]:shadow-sm font-bold transition-all text-sm"
          >
            <MessageSquare className="w-4 h-4 mr-2.5" />
            Messages ({filteredMessages.length})
          </TabsTrigger>
        </TabsList>

        {/* --- Appointments Content --- */}
        <TabsContent value="appointments" className="mt-0 outline-none focus:ring-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAppointments.map((apt) => (
              <Card key={apt.id} className="group border border-white/10 shadow-sm bg-card hover:shadow-md transition-all duration-300 overflow-hidden rounded-xl">
                <CardContent className="p-5 space-y-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12 border border-brand-yellow/20 rounded-md">
                      <AvatarFallback className="bg-brand-blue-deep text-brand-yellow font-bold text-base rounded-md">{apt.client.avatar}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <h3 className="font-bold text-lg text-brand-blue-deep dark:text-white leading-none mb-1.5">{apt.client.name}</h3>
                      <div className="flex items-center gap-1.5 text-xs text-brand-blue-muted dark:text-white/40">
                        <Mail className="w-3.5 h-3.5" /> {apt.client.email}
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold uppercase text-brand-blue-muted tracking-widest">Date</span>
                      <div className="flex items-center gap-2 font-bold text-brand-blue-deep dark:text-white text-sm">
                        <Calendar className="w-4 h-4 text-brand-yellow" />
                        {apt.date}
                      </div>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold uppercase text-brand-blue-muted tracking-widest">Créneau</span>
                      <div className="flex items-center gap-2 font-bold text-brand-blue-deep dark:text-white text-sm">
                        <Clock className="w-4 h-4 text-brand-yellow" />
                        {apt.time}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* --- Simulations Content --- */}
        <TabsContent value="simulations" className="mt-0 outline-none focus:ring-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSimulations.map((sim) => (
              <Card key={sim.id} className="border border-white/10 shadow-sm bg-card hover:shadow-md transition-all duration-300 rounded-xl overflow-hidden">
                <CardHeader className="p-4 pb-0 flex flex-row items-center justify-end">
                  <span className="text-[10px] font-bold text-brand-blue-muted uppercase tracking-widest">{sim.date}</span>
                </CardHeader>
                <CardContent className="p-4 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-brand-blue-deep dark:text-white leading-tight mb-1">{sim.objective}</h3>
                    <p className="text-brand-blue-muted dark:text-white/40 text-[10px] font-bold uppercase tracking-tighter">Audit Patrimonial</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                      <span className="text-brand-blue-muted font-medium flex items-center gap-1.5"><TrendingUp className="w-4 h-4" /> Impôt / an</span>
                      <span className="font-bold text-brand-yellow text-base">{sim.income}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                      <span className="text-brand-blue-muted font-medium flex items-center gap-1.5"><User className="w-4 h-4" /> Âge</span>
                      <span className="font-bold text-brand-blue-deep dark:text-white text-base">{sim.age}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                      <span className="text-brand-blue-muted font-medium flex items-center gap-1.5"><Building className="w-4 h-4" /> Résidence</span>
                      <span className="font-bold text-brand-blue-deep dark:text-white text-base">{sim.residence}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-brand-blue-muted font-medium flex items-center gap-1.5"><MapPin className="w-4 h-4" /> Code Postal</span>
                      <span className="font-bold text-brand-blue-deep dark:text-white text-base">{sim.zipcode}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                    <Avatar className="h-10 w-10 rounded-md">
                      <AvatarFallback className="bg-muted text-xs font-bold rounded-md">{sim.client.avatar}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="font-bold text-brand-blue-deep dark:text-white text-base leading-none mb-1">{sim.client.name}</span>
                      <span className="text-[11px] text-brand-blue-muted">{sim.client.email}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* --- Messages Content --- */}
        <TabsContent value="messages" className="mt-0 outline-none focus:ring-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {messages.map((msg) => (
              <Card key={msg.id} className="border border-white/10 shadow-sm bg-card hover:shadow-md transition-all duration-300 rounded-xl overflow-hidden group">
                <CardHeader className="p-4 flex flex-row items-center justify-between bg-muted/5">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12 rounded-md">
                      <AvatarFallback className="bg-brand-blue-deep text-brand-yellow font-bold text-base rounded-md">{msg.client.avatar}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <h3 className="font-bold text-lg text-brand-blue-deep dark:text-white leading-none mb-1">{msg.client.name}</h3>
                      <div className="flex items-center gap-2 text-xs text-brand-blue-muted dark:text-white/40">
                        <Mail className="w-3.5 h-3.5" /> {msg.client.email}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-brand-blue-muted uppercase tracking-widest">{msg.date}</span>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="p-5 bg-muted/10 rounded-md border border-white/5 relative">
                    <span className="absolute -top-2 -left-1 text-2xl text-brand-yellow/20 font-serif">"</span>
                    <p className="text-brand-blue-muted dark:text-white/60 text-sm leading-relaxed italic">
                      {msg.message}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
