"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus } from "lucide-react"

export function AddPaymentForm({ studentId }: { studentId: string }) {
  const [isOpen, setIsOpen] = useState(false)
  const [amount, setAmount] = useState("")
  const [dueDate, setDueDate] = useState("")
  const [status, setStatus] = useState("pending")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    const supabase = createClient()
    const { error } = await supabase.from("payments").insert({
      student_id: studentId,
      amount: Number.parseFloat(amount),
      due_date: dueDate,
      status,
    })

    if (error) {
      alert("Erro ao adicionar pagamento: " + error.message)
    } else {
      setAmount("")
      setDueDate("")
      setStatus("pending")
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
        Adicionar Pagamento
      </Button>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 border border-red-800 rounded-lg bg-red-900/30">
      <div className="grid gap-2">
        <Label htmlFor="amount" className="text-white">
          Valor (R$)
        </Label>
        <Input
          id="amount"
          type="number"
          step="0.01"
          min="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="500.00"
          className="bg-red-900/50 border-red-800 text-white"
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="dueDate" className="text-white">
          Data de Vencimento
        </Label>
        <Input
          id="dueDate"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="bg-red-900/50 border-red-800 text-white"
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="status" className="text-white">
          Status
        </Label>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="bg-red-900/50 border-red-800 text-white">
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
