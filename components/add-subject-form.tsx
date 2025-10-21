"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus } from "lucide-react"

export function AddSubjectForm() {
  const [isOpen, setIsOpen] = useState(false)
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    const supabase = createClient()
    const { error } = await supabase.from("subjects").insert({
      name,
      description: description || null,
    })

    if (error) {
      alert("Erro ao adicionar matéria: " + error.message)
    } else {
      setName("")
      setDescription("")
      setIsOpen(false)
      router.refresh()
    }

    setIsLoading(false)
  }

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold"
      >
        <Plus className="w-4 h-4 mr-2" />
        Adicionar Matéria
      </Button>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 border border-red-800 rounded-lg bg-red-900/30">
      <div className="grid gap-2">
        <Label htmlFor="name" className="text-white">
          Nome da Matéria
        </Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex: Combate a Incêndio"
          className="bg-red-900/50 border-red-800 text-white"
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="description" className="text-white">
          Descrição (opcional)
        </Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Descrição da matéria"
          className="bg-red-900/50 border-red-800 text-white"
        />
      </div>
      <div className="flex gap-2">
        <Button
          type="submit"
          disabled={isLoading}
          className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold"
        >
          {isLoading ? "Salvando..." : "Salvar"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => setIsOpen(false)}
          className="bg-transparent border-red-800 text-white hover:bg-red-800"
        >
          Cancelar
        </Button>
      </div>
    </form>
  )
}
