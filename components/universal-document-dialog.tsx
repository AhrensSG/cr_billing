"use client"

import type React from "react"
import { useEffect, useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Trash2, UserPlus } from "lucide-react"
import { ClientDialog } from "@/components/client-dialog"

type DocumentType = "invoice" | "quote" | "report" | "reminder"

interface DocumentItem {
  description: string
  quantity: number
  price: number
  total: number
}

interface UniversalDocumentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  documentType: DocumentType
  onSave: (data: any) => void
}

const mockClients = [
  { number: "CLI-001", name: "Empresa ABC S.A." },
  { number: "CLI-002", name: "Comercial XYZ Ltda." },
  { number: "CLI-003", name: "Servicios DEF Corp." },
]

const documentTitles = {
  invoice: "Factura",
  quote: "Presupuesto",
  report: "Informe",
  reminder: "Recordatorio",
}

export function UniversalDocumentDialog({ open, onOpenChange, documentType, onSave }: UniversalDocumentDialogProps) {
  const [clientDialogOpen, setClientDialogOpen] = useState(false)
  const [formData, setFormData] = useState({
    clientNumber: "",
    clientName: "",
    date: new Date().toISOString().split("T")[0],
    dueDate: "",
    subject: "",
    notes: "",
  })

  const [items, setItems] = useState<DocumentItem[]>([{ description: "", quantity: 1, price: 0, total: 0 }])

  useEffect(() => {
    if (open) {
      setFormData({
        clientNumber: "",
        clientName: "",
        date: new Date().toISOString().split("T")[0],
        dueDate: "",
        subject: "",
        notes: "",
      })
      setItems([{ description: "", quantity: 1, price: 0, total: 0 }])
    }
  }, [open, documentType])

  const handleClientChange = (clientNumber: string) => {
    const client = mockClients.find((c) => c.number === clientNumber)
    if (client) {
      setFormData({ ...formData, clientNumber: client.number, clientName: client.name })
    }
  }

  const handleNewClient = (clientData: any) => {
    console.log("[v0] Nuevo cliente creado:", clientData)
    setClientDialogOpen(false)
  }

  const handleItemChange = (index: number, field: keyof DocumentItem, value: string | number) => {
    const newItems = [...items]
    newItems[index] = { ...newItems[index], [field]: value }

    if (field === "quantity" || field === "price") {
      newItems[index].total = newItems[index].quantity * newItems[index].price
    }

    setItems(newItems)
  }

  const addItem = () => {
    setItems([...items, { description: "", quantity: 1, price: 0, total: 0 }])
  }

  const removeItem = (index: number) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index))
    }
  }

  const calculateTotals = () => {
    const subtotal = items.reduce((sum, item) => sum + item.total, 0)
    const tax = subtotal * 0.081
    const total = subtotal + tax
    return { subtotal, tax, total }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const { subtotal, tax, total } = calculateTotals()
    onSave({
      documentType,
      ...formData,
      items,
      subtotal,
      tax,
      total,
    })
  }

  const { subtotal, tax, total } = calculateTotals()
  const showItems = documentType === "invoice" || documentType === "quote"
  const showDueDate = documentType === "invoice" || documentType === "reminder"

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[700px]">
          <DialogHeader>
            <DialogTitle>Nueva {documentTitles[documentType]}</DialogTitle>
            <DialogDescription>Completa los datos del documento</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="client">Cliente</Label>
                <div className="flex gap-2">
                  <Select value={formData.clientNumber} onValueChange={handleClientChange} required>
                    <SelectTrigger className="flex-1">
                      <SelectValue placeholder="Selecciona un cliente" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockClients.map((client) => (
                        <SelectItem key={client.number} value={client.number}>
                          {client.number} - {client.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button type="button" variant="outline" size="icon" onClick={() => setClientDialogOpen(true)}>
                    <UserPlus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="date">Fecha</Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                  />
                </div>
                {showDueDate && (
                  <div className="grid gap-2">
                    <Label htmlFor="dueDate">
                      {documentType === "invoice" ? "Fecha de Vencimiento" : "Fecha de Recordatorio"}
                    </Label>
                    <Input
                      id="dueDate"
                      type="date"
                      value={formData.dueDate}
                      onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                      required
                    />
                  </div>
                )}
              </div>

              {(documentType === "report" || documentType === "reminder") && (
                <div className="grid gap-2">
                  <Label htmlFor="subject">Asunto</Label>
                  <Input
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Asunto del documento"
                    required
                  />
                </div>
              )}

              {showItems && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Ítems</Label>
                    <Button type="button" variant="outline" size="sm" onClick={addItem}>
                      <Plus className="mr-2 h-4 w-4" />
                      Agregar Ítem
                    </Button>
                  </div>

                  {items.map((item, index) => (
                    <div key={index} className="grid gap-2 rounded-lg border p-3">
                      <div className="grid gap-2">
                        <Input
                          placeholder="Descripción del servicio/producto"
                          value={item.description}
                          onChange={(e) => handleItemChange(index, "description", e.target.value)}
                          required
                        />
                      </div>
                      <div className="grid grid-cols-[1fr_1fr_1fr_auto] gap-2">
                        <Input
                          type="number"
                          placeholder="Cantidad"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => handleItemChange(index, "quantity", Number(e.target.value))}
                          required
                        />
                        <Input
                          type="number"
                          placeholder="Precio"
                          min="0"
                          step="0.01"
                          value={item.price}
                          onChange={(e) => handleItemChange(index, "price", Number(e.target.value))}
                          required
                        />
                        <Input value={`$${item.total.toFixed(2)}`} disabled />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => removeItem(index)}
                          disabled={items.length === 1}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}

                  <div className="space-y-2 rounded-lg border bg-muted/50 p-4">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal:</span>
                      <span className="font-medium">CHF {subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>TVA (8.1%):</span>
                      <span className="font-medium">CHF {tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2 text-base font-bold">
                      <span>Total:</span>
                      <span>CHF {total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid gap-2">
                <Label htmlFor="notes">Notas</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Notas adicionales..."
                  rows={3}
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancelar
              </Button>
              <Button type="submit">Crear {documentTitles[documentType]}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ClientDialog open={clientDialogOpen} onOpenChange={setClientDialogOpen} client={null} onSave={handleNewClient} />
    </>
  )
}
