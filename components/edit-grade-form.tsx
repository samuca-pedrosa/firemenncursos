"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Pencil, Trash2 } from "lucide-react"

interface Grade {
  id: string
  subject: string
  grade: number
  exam_date: string
  notes: string | null
}

export function EditGradeForm({ grade }: { grade: Grade }) {
  const [isEditing, setIsEditing] = useState(false)
  const [subject, setSubject] = useState(grade.subject)
  const [gradeValue, setGradeValue] = useState(grade.grade.toString())
  const [examDate, setExamDate] = useState(grade.exam_date)
  const [notes, setNotes] = useState(grade.notes || "")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    const supabase = createClient()
    const { error } = await supabase
      .from("grades")
      .update({
        subject,
        grade: Number.parseFloat(gradeValue),
        exam_date: examDate,
        notes: notes || null,
      })
      .eq("id", grade.id)

    if (error) {
      alert("Erro ao atualizar nota: " + error.message)
    } else {
      setIsEditing(false)
      router.refresh()
    }

    setIsLoading(false)
  }

  const handleDelete = async () => {
    if (!confirm("Tem certeza que deseja excluir esta nota?")) return

    setIsLoading(true)
    const supabase = createClient()
    const { error } = await supabase.from("grades").delete().eq("id", grade.id)

    if (error) {
      alert("Erro ao excluir nota: " + error.message)
    } else {
      router.refresh()
    }

    setIsLoading(false)
  }

  if (!isEditing) {
    return (
      <div className="flex gap-2 mt-2">
        <Button size="sm" variant="outline" onClick={() => setIsEditing(true)} className="flex-1">
          <Pencil className="w-3 h-3 mr-1" />
          Editar
        </Button>
        <Button size="sm" variant="destructive" onClick={handleDelete} disabled={isLoading}>
          <Trash2 className="w-3 h-3" />
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleUpdate} className="space-y-3 mt-3 pt-3 border-t border-border">
      <div className="grid gap-2">
        <Label htmlFor={`subject-${grade.id}`}>Matéria</Label>
        <Input
          id={`subject-${grade.id}`}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          required
          size={1}
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`grade-${grade.id}`}>Nota</Label>
        <Input
          id={`grade-${grade.id}`}
          type="number"
          step="0.1"
          min="0"
          max="10"
          value={gradeValue}
          onChange={(e) => setGradeValue(e.target.value)}
          required
          size={1}
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`date-${grade.id}`}>Data</Label>
        <Input
          id={`date-${grade.id}`}
          type="date"
          value={examDate}
          onChange={(e) => setExamDate(e.target.value)}
          required
          size={1}
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`notes-${grade.id}`}>Observações</Label>
        <Textarea id={`notes-${grade.id}`} value={notes} onChange={(e) => setNotes(e.target.value)} />
      </div>
      <div className="flex gap-2">
        <Button type="submit" size="sm" disabled={isLoading} className="flex-1">
          {isLoading ? "Salvando..." : "Salvar"}
        </Button>
        <Button type="button" size="sm" variant="outline" onClick={() => setIsEditing(false)}>
          Cancelar
        </Button>
      </div>
    </form>
  )
}
