"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import type { Invoice } from "@/app/dashboard/invoices/page"
import { generateInvoicePDF } from "@/lib/pdf-generator"
import { useState } from "react"

interface InvoicePreviewDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  invoice: Invoice | null
}

export function InvoicePreviewDialog({ open, onOpenChange, invoice }: InvoicePreviewDialogProps) {
  const [isGenerating, setIsGenerating] = useState(false)

  if (!invoice) return null

  const handleDownloadPDF = async () => {
    setIsGenerating(true)
    try {
      await generateInvoicePDF(invoice)
    } catch (error) {
      console.error("Error generando PDF:", error)
      alert("Hubo un error al generar el PDF. Por favor intenta nuevamente.")
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[800px]">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Vista Previa - {invoice.number}</span>
            <Button onClick={handleDownloadPDF} size="sm" disabled={isGenerating}>
              <Download className="mr-2 h-4 w-4" />
              {isGenerating ? "Generando..." : "Descargar PDF"}
            </Button>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 rounded-lg border bg-white p-8 text-foreground">
          <div className="flex items-start justify-between border-b pb-6">
            <div>
              <h2 className="text-2xl font-bold text-primary">FacturaFácil</h2>
              <p className="text-sm text-muted-foreground">Sistema de Facturación</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">{invoice.number}</p>
              <p className="text-sm text-muted-foreground">Factura</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="mb-2 text-sm font-semibold text-muted-foreground">FACTURADO A:</h3>
              <p className="font-medium">{invoice.clientName}</p>
              <p className="text-sm text-muted-foreground">{invoice.clientNumber}</p>
            </div>
            <div className="text-right">
              <div className="mb-2">
                <span className="text-sm text-muted-foreground">Fecha de Emisión: </span>
                <span className="font-medium">{new Date(invoice.date).toLocaleDateString("es-ES")}</span>
              </div>
              <div>
                <span className="text-sm text-muted-foreground">Fecha de Vencimiento: </span>
                <span className="font-medium">{new Date(invoice.dueDate).toLocaleDateString("es-ES")}</span>
              </div>
            </div>
          </div>

          <div>
            <table className="w-full">
              <thead className="border-b">
                <tr className="text-left">
                  <th className="pb-2 text-sm font-semibold text-muted-foreground">DESCRIPCIÓN</th>
                  <th className="pb-2 text-right text-sm font-semibold text-muted-foreground">CANT.</th>
                  <th className="pb-2 text-right text-sm font-semibold text-muted-foreground">PRECIO</th>
                  <th className="pb-2 text-right text-sm font-semibold text-muted-foreground">TOTAL</th>
                </tr>
              </thead>
              <tbody>
                {invoice.items.map((item, index) => (
                  <tr key={index} className="border-b">
                    <td className="py-3">{item.description}</td>
                    <td className="py-3 text-right">{item.quantity}</td>
                    <td className="py-3 text-right">${item.price.toFixed(2)}</td>
                    <td className="py-3 text-right font-medium">${item.total.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end">
            <div className="w-64 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal:</span>
                <span className="font-medium">${invoice.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">IVA (19%):</span>
                <span className="font-medium">${invoice.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t pt-2 text-lg font-bold">
                <span>Total:</span>
                <span>${invoice.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="border-t pt-6 text-center text-sm text-muted-foreground">
            <p>Gracias por su preferencia</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
