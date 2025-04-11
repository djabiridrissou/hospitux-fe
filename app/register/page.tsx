"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, ArrowLeft } from "lucide-react"
import { registerUser } from "@/lib/auth"
import { useToast } from "@/hooks/use-toast"

export default function RegisterPage() {
  const [formType, setFormType] = useState("patient")
  const [formData, setFormData] = useState({
    // Champs communs
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
    
    // Champs pour patient/médecin/secrétaire
    firstName: "",
    lastName: "",
    
    // Champs pour hôpital
    name: "",
    address: "",
    website: "",
    type: "public",
    status: "active",
  })
  
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFormTypeChange = (value: string) => {
    setFormType(value)
    
    // Réinitialiser certains champs selon le type de formulaire
    if (value === "hospital") {
      setFormData(prev => ({
        ...prev,
        firstName: "",
        lastName: "",
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        name: "",
        address: "",
        website: "",
        type: "public",
        status: "active",
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Erreur",
        description: "Les mots de passe ne correspondent pas.",
        variant: "destructive",
      })
      setIsLoading(false)
      return
    }

    try {
      // Préparer les données à envoyer selon le type de formulaire
      const dataToSubmit: any = {
        ...formData,
        role: formType,
      }
      
      const success = await registerUser(dataToSubmit)

      if (success) {
        toast({
          title: "Inscription réussie",
          description: "Votre compte a été créé avec succès.",
          variant: "default",
        })
        router.push("/login")
      } else {
        toast({
          title: "Échec de l'inscription",
          description: "Une erreur s'est produite lors de l'inscription.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur s'est produite. Veuillez réessayer.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4 py-10">
      <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 text-gray-600 hover:text-gray-900">
        <ArrowLeft className="h-4 w-4" />
        Retour à l'accueil
      </Link>

      <div className="flex items-center gap-2 mb-8">
        <Heart className="h-8 w-8 text-rose-500" />
        <span className="font-bold text-2xl">SantéTogo</span>
      </div>

      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center">Créer un compte</CardTitle>
          <CardDescription className="text-center">
            Remplissez le formulaire ci-dessous pour créer votre compte
          </CardDescription>
          
          <div className="pt-4">
            <Label htmlFor="formType" className="mb-2 block">Type de compte</Label>
            <Select value={formType} onValueChange={handleFormTypeChange}>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionnez un type de compte" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="patient">Patient</SelectItem>
                <SelectItem value="doctor">Médecin</SelectItem>
                <SelectItem value="secretary">Secrétaire</SelectItem>
                <SelectItem value="hospital">Hôpital</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {formType === "hospital" ? (
              <>
                <div className="space-y-2">
                  <Label htmlFor="name">Nom de l'hôpital</Label>
                  <Input id="name" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="address">Adresse</Label>
                  <Input id="address" name="address" value={formData.address} onChange={handleChange} required />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="type">Type d'hôpital</Label>
                  <Select value={formData.type} onValueChange={(value) => handleSelectChange("type", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez le type d'hôpital" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Public</SelectItem>
                      <SelectItem value="private">Privé</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="website">Site web</Label>
                  <Input 
                    id="website" 
                    name="website" 
                    type="url" 
                    placeholder="https://www.example.com"
                    value={formData.website} 
                    onChange={handleChange} 
                    required 
                  />
                </div>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Prénom</Label>
                  <Input id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Nom</Label>
                  <Input id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} required />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="exemple@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phoneNumber">Numéro de téléphone</Label>
              <Input
                id="phoneNumber"
                name="phoneNumber"
                type="tel"
                placeholder="+228 XX XX XX XX"
                value={formData.phoneNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <Input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirmer le mot de passe</Label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col">
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Inscription en cours..." : "S'inscrire"}
            </Button>
            <p className="mt-4 text-center text-sm text-gray-600">
              Vous avez déjà un compte?{" "}
              <Link href="/login" className="text-blue-600 hover:underline">
                Se connecter
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}