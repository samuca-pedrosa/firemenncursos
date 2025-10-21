"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus } from "lucide-react"
import { MOCK_SUBJECTS } from "@/lib/supabase/client"

export function AddGradeForm({ studentId }: { studentId: string }) {
  const [isOpen, setIsOpen] = useState(false)
  const [subject, setSubject] = useState("")
  const [grade, setGrade] = useState("")
  const [examDate, setExamDate] = useState("")
  const [notes, setNotes] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    const supabase = createClient()
    const { error } = await supabase.from("grades").insert({
      student_id: studentId,
      subject,
      grade: Number.parseFloat(grade),
      exam_date: examDate,
      notes: notes || null,
    })

    if (error) {
      alert("Erro ao adicionar nota: " + error.message)
    } else {
      setSubject("")
      setGrade("")
      setExamDate("")
      setNotes("")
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
        Adicionar Nota
      </Button>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 border border-red-800 rounded-lg bg-red-900/30">
      <div className="grid gap-2">
        <Label htmlFor="subject" className="text-white">
          Matéria
        </Label>
        <Select value={subject} onValueChange={setSubject} required>
          <SelectTrigger className="bg-red-900/50 border-red-800 text-white">
            <SelectValue placeholder="Selecione a matéria" />
          </SelectTrigger>
          <SelectContent>
            {MOCK_SUBJECTS.map((subj) => (
              <SelectItem key={subj.id} value={subj.name}>
                {subj.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="grade" className="text-white">
          Nota (0-10)
        </Label>
        <Input
          id="grade"
          type="number"
          step="0.1"
          min="0"
          max="10"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
          placeholder="8.5"
          className="bg-red-900/50 border-red-800 text-white"
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="examDate" className="text-white">
          Data da Avaliação
        </Label>
        <Input
          id="examDate"
          type="date"
          value={examDate}
          onChange={(e) => setExamDate(e.target.value)}
          className="bg-red-900/50 border-red-800 text-white"
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="notes" className="text-white">
          Observações (opcional)
        </Label>
        <Textarea
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Observações sobre a avaliação"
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
