"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, Pencil, Trash2, Eye } from "lucide-react"
import { InvoiceDialog } from "@/components/invoice-dialog"
import { InvoicePreviewDialog } from "@/components/invoice-preview-dialog"

export interface Invoice {
  id: string
  number: string
  clientName: string
  clientNumber: string
  date: string
  dueDate: string
  items: InvoiceItem[]
  subtotal: number
  tax: number
  total: number
  status: "paid" | "pending" | "overdue"
}

export interface InvoiceItem {
  description: string
  quantity: number
  price: number
  total: number
}

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([
    {
      id: "1",
      number: "FAC-001",
      clientName: "Empresa ABC S.A.",
      clientNumber: "CLI-001",
      date: "2025-10-22",
      dueDate: "2025-11-22",
      items: [
        { description: "Servicio de Consultoría", quantity: 10, price: 100, total: 1000 },
        { description: "Soporte Técnico", quantity: 5, price: 50, total: 250 },
      ],
      subtotal: 1250,
      tax: 237.5,
      total: 1487.5,
      status: "paid",
    },
    {
      id: "2",
      number: "FAC-002",
      clientName: "Comercial XYZ Ltda.",
      clientNumber: "CLI-002",
      date: "2025-10-21",
      dueDate: "2025-11-21",
      items: [{ description: "Desarrollo Web", quantity: 1, price: 890, total: 890 }],
      subtotal: 890,
      tax: 169.1,
      total: 1059.1,
      status: "pending",
    },
    {
      id: "3",
      number: "FAC-003",
      clientName: "Servicios DEF Corp.",
      clientNumber: "CLI-003",
      date: "2025-10-20",
      dueDate: "2025-10-25",
      items: [
        { description: "Diseño Gráfico", quantity: 3, price: 500, total: 1500 },
        { description: "Marketing Digital", quantity: 2, price: 300, total: 600 },
      ],
      subtotal: 2100,
      tax: 399,
      total: 2499,
      status: "overdue",
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [previewDialogOpen, setPreviewDialogOpen] = useState(false)
  const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null)
  const [previewInvoice, setPreviewInvoice] = useState<Invoice | null>(null)

  const filteredInvoices = invoices.filter(
    (invoice) =>
      invoice.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.clientName.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddInvoice = () => {
    setEditingInvoice(null)
    setDialogOpen(true)
  }

  const handleEditInvoice = (invoice: Invoice) => {
    setEditingInvoice(invoice)
    setDialogOpen(true)
  }

  const handleDeleteInvoice = (id: string) => {
    if (confirm("¿Estás seguro de que deseas eliminar esta factura?")) {
      setInvoices(invoices.filter((inv) => inv.id !== id))
    }
  }

  const handlePreviewInvoice = (invoice: Invoice) => {
    setPreviewInvoice(invoice)
    setPreviewDialogOpen(true)
  }

  const handleSaveInvoice = (invoice: Omit<Invoice, "id" | "number">) => {
    if (editingInvoice) {
      setInvoices(invoices.map((inv) => (inv.id === editingInvoice.id ? { ...inv, ...invoice } : inv)))
    } else {
      const newNumber = `FAC-${String(invoices.length + 1).padStart(3, "0")}`
      const newInvoice: Invoice = {
        id: String(Date.now()),
        number: newNumber,
        ...invoice,
      }
      setInvoices([...invoices, newInvoice])
    }
    setDialogOpen(false)
  }

  const getStatusBadge = (status: Invoice["status"]) => {
    const variants = {
      paid: { label: "Pagada", className: "bg-green-500/10 text-green-700 dark:text-green-400" },
      pending: { label: "Pendiente", className: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400" },
      overdue: { label: "Vencida", className: "bg-red-500/10 text-red-700 dark:text-red-400" },
    }
    const variant = variants[status]
    return <Badge className={variant.className}>{variant.label}</Badge>
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Facturas</h1>
            <p className="text-muted-foreground">Gestiona todas tus facturas</p>
          </div>
          <Button onClick={handleAddInvoice}>
            <Plus className="mr-2 h-4 w-4" />
            Nueva Factura
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Lista de Facturas</CardTitle>
            <CardDescription>Todas las facturas generadas en el sistema</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Buscar por número o cliente..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Número</TableHead>
                    <TableHead>Cliente</TableHead>
                    <TableHead className="hidden md:table-cell">Fecha</TableHead>
                    <TableHead className="hidden lg:table-cell">Total</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInvoices.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center text-muted-foreground">
                        No se encontraron facturas
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredInvoices.map((invoice) => (
                      <TableRow key={invoice.id}>
                        <TableCell className="font-medium">{invoice.number}</TableCell>
                        <TableCell>{invoice.clientName}</TableCell>
                        <TableCell className="hidden md:table-cell">
                          {new Date(invoice.date).toLocaleDateString("es-ES")}
                        </TableCell>
                        <TableCell className="hidden lg:table-cell">${invoice.total.toFixed(2)}</TableCell>
                        <TableCell>{getStatusBadge(invoice.status)}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button variant="ghost" size="icon" onClick={() => handlePreviewInvoice(invoice)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => handleEditInvoice(invoice)}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => handleDeleteInvoice(invoice.id)}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      <InvoiceDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        invoice={editingInvoice}
        onSave={handleSaveInvoice}
      />

      <InvoicePreviewDialog open={previewDialogOpen} onOpenChange={setPreviewDialogOpen} invoice={previewInvoice} />
    </DashboardLayout>
  )
}
