"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Pencil, Trash2 } from "lucide-react"

interface Payment {
  id: string
  amount: number
  due_date: string
  paid_date: string | null
  status: string
}

export function EditPaymentForm({ payment }: { payment: Payment }) {
  const [isEditing, setIsEditing] = useState(false)
  const [amount, setAmount] = useState(payment.amount.toString())
  const [dueDate, setDueDate] = useState(payment.due_date)
  const [paidDate, setPaidDate] = useState(payment.paid_date || "")
  const [status, setStatus] = useState(payment.status)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    const supabase = createClient()
    const { error } = await supabase
      .from("payments")
      .update({
        amount: Number.parseFloat(amount),
        due_date: dueDate,
        paid_date: paidDate || null,
        status,
      })
      .eq("id", payment.id)

    if (error) {
      alert("Erro ao atualizar pagamento: " + error.message)
    } else {
      setIsEditing(false)
      router.refresh()
    }

    setIsLoading(false)
  }

  const handleDelete = async () => {
    if (!confirm("Tem certeza que deseja excluir este pagamento?")) return

    setIsLoading(true)
    const supabase = createClient()
    const { error } = await supabase.from("payments").delete().eq("id", payment.id)

    if (error) {
      alert("Erro ao excluir pagamento: " + error.message)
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
        <Label htmlFor={`amount-${payment.id}`}>Valor (R$)</Label>
        <Input
          id={`amount-${payment.id}`}
          type="number"
          step="0.01"
          min="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          size={1}
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`dueDate-${payment.id}`}>Vencimento</Label>
        <Input
          id={`dueDate-${payment.id}`}
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          required
          size={1}
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`paidDate-${payment.id}`}>Data de Pagamento</Label>
        <Input
          id={`paidDate-${payment.id}`}
          type="date"
          value={paidDate}
          onChange={(e) => setPaidDate(e.target.value)}
          size={1}
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`status-${payment.id}`}>Status</Label>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pending">Pendente</SelectItem>
            <SelectItem value="paid">Pago</SelectItem>
            <SelectItem value="overdue">Atrasado</SelectItem>
          </SelectContent>
        </Select>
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
