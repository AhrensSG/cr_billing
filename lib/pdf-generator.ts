import type { Invoice } from "@/app/dashboard/invoices/page"

export async function generateInvoicePDF(invoice: Invoice): Promise<void> {
  // Importar jsPDF dinámicamente para evitar problemas con SSR
  const { jsPDF } = await import("jspdf")

  const doc = new jsPDF()

  const primaryColor = [0, 85, 164] as [number, number, number] // Azul Francia
  const accentColor = [239, 65, 53] as [number, number, number] // Rojo Francia
  const textColor = [38, 38, 38] as [number, number, number]
  const mutedColor = [128, 128, 128] as [number, number, number]

  // Header - Logo y título
  doc.setFillColor(...primaryColor)
  doc.rect(0, 0, 210, 40, "F")

  doc.setTextColor(255, 255, 255)
  doc.setFontSize(24)
  doc.setFont("helvetica", "bold")
  doc.text("FacturaFácil", 20, 20)

  doc.setFontSize(10)
  doc.setFont("helvetica", "normal")
  doc.text("Sistema de Facturación", 20, 28)

  // Número de factura
  doc.setFontSize(20)
  doc.setFont("helvetica", "bold")
  doc.text(invoice.number, 190, 20, { align: "right" })

  doc.setFontSize(10)
  doc.setFont("helvetica", "normal")
  doc.text("FACTURA", 190, 28, { align: "right" })

  // Información del cliente y fechas
  doc.setTextColor(...textColor)
  doc.setFontSize(10)

  // Cliente
  doc.setFont("helvetica", "bold")
  doc.text("FACTURADO A:", 20, 55)
  doc.setFont("helvetica", "normal")
  doc.text(invoice.clientName, 20, 62)
  doc.setTextColor(...mutedColor)
  doc.text(invoice.clientNumber, 20, 68)

  // Fechas
  doc.setTextColor(...textColor)
  doc.setFont("helvetica", "normal")
  doc.text("Fecha de Emisión:", 130, 55)
  doc.setFont("helvetica", "bold")
  doc.text(new Date(invoice.date).toLocaleDateString("es-ES"), 190, 55, { align: "right" })

  doc.setFont("helvetica", "normal")
  doc.text("Fecha de Vencimiento:", 130, 62)
  doc.setFont("helvetica", "bold")
  doc.text(new Date(invoice.dueDate).toLocaleDateString("es-ES"), 190, 62, { align: "right" })

  // Línea separadora
  doc.setDrawColor(...mutedColor)
  doc.line(20, 75, 190, 75)

  // Tabla de ítems - Header
  let yPosition = 85

  doc.setFillColor(245, 245, 245)
  doc.rect(20, yPosition - 5, 170, 8, "F")

  doc.setTextColor(...mutedColor)
  doc.setFontSize(9)
  doc.setFont("helvetica", "bold")
  doc.text("DESCRIPCIÓN", 22, yPosition)
  doc.text("CANT.", 130, yPosition, { align: "right" })
  doc.text("PRECIO", 155, yPosition, { align: "right" })
  doc.text("TOTAL", 188, yPosition, { align: "right" })

  yPosition += 10

  // Tabla de ítems - Contenido
  doc.setTextColor(...textColor)
  doc.setFont("helvetica", "normal")

  invoice.items.forEach((item) => {
    // Verificar si necesitamos una nueva página
    if (yPosition > 250) {
      doc.addPage()
      yPosition = 20
    }

    doc.text(item.description, 22, yPosition)
    doc.text(item.quantity.toString(), 130, yPosition, { align: "right" })
    doc.text(`$${item.price.toFixed(2)}`, 155, yPosition, { align: "right" })
    doc.setFont("helvetica", "bold")
    doc.text(`$${item.total.toFixed(2)}`, 188, yPosition, { align: "right" })
    doc.setFont("helvetica", "normal")

    yPosition += 8
  })

  // Línea antes de totales
  yPosition += 5
  doc.line(20, yPosition, 190, yPosition)
  yPosition += 10

  // Totales
  const totalsX = 130

  doc.setTextColor(...mutedColor)
  doc.setFont("helvetica", "normal")
  doc.text("Subtotal:", totalsX, yPosition)
  doc.setTextColor(...textColor)
  doc.setFont("helvetica", "bold")
  doc.text(`$${invoice.subtotal.toFixed(2)}`, 188, yPosition, { align: "right" })

  yPosition += 7
  doc.setTextColor(...mutedColor)
  doc.setFont("helvetica", "normal")
  doc.text("IVA (19%):", totalsX, yPosition)
  doc.setTextColor(...textColor)
  doc.setFont("helvetica", "bold")
  doc.text(`$${invoice.tax.toFixed(2)}`, 188, yPosition, { align: "right" })

  yPosition += 10
  doc.setDrawColor(...textColor)
  doc.line(totalsX, yPosition - 3, 190, yPosition - 3)

  doc.setFontSize(12)
  doc.setFont("helvetica", "bold")
  doc.text("Total:", totalsX, yPosition)
  doc.text(`$${invoice.total.toFixed(2)}`, 188, yPosition, { align: "right" })

  // Footer
  doc.setFontSize(9)
  doc.setFont("helvetica", "normal")
  doc.setTextColor(...mutedColor)
  doc.text("Gracias por su preferencia", 105, 280, { align: "center" })

  // Descargar el PDF
  doc.save(`${invoice.number}.pdf`)
}
