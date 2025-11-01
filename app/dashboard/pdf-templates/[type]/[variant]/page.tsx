"use client"

import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { InvoiceTemplate1 } from "@/components/templates/invoice-template-1"
import { InvoiceTemplate2 } from "@/components/templates/invoice-template-2"
import { QuoteTemplate1 } from "@/components/templates/quote-template-1"
import { QuoteTemplate2 } from "@/components/templates/quote-template-2"
import { ReportTemplate1 } from "@/components/templates/report-template-1"
import { ReportTemplate2 } from "@/components/templates/report-template-2"
import { ReminderTemplate1 } from "@/components/templates/reminder-template-1"
import { ReminderTemplate2 } from "@/components/templates/reminder-template-2"
import type { JSX } from "react"

export default function TemplateViewPage() {
  const params = useParams()
  const router = useRouter()
  const type = params.type as string
  const variant = params.variant as string

  const getTemplate = () => {
    const key = `${type}-${variant}`
    const templates: Record<string, JSX.Element> = {
      "invoice-1": <InvoiceTemplate1 />,
      "invoice-2": <InvoiceTemplate2 />,
      "quote-1": <QuoteTemplate1 />,
      "quote-2": <QuoteTemplate2 />,
      "report-1": <ReportTemplate1 />,
      "report-2": <ReportTemplate2 />,
      "reminder-1": <ReminderTemplate1 />,
      "reminder-2": <ReminderTemplate2 />,
    }
    return templates[key] || <div>Modelo no encontrado</div>
  }

  const getTitle = () => {
    const titles: Record<string, string> = {
      invoice: "Factura",
      quote: "Presupuesto",
      report: "Informe",
      reminder: "Recordatorio",
    }
    return `${titles[type] || "Documento"} - Modelo ${variant}`
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header con botón de volver */}
        <div className="mb-6 flex items-center gap-4">
          <Button variant="outline" size="sm" onClick={() => router.push("/dashboard/pdf-templates")} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Volver a Modelos
          </Button>
          <h1 className="text-2xl font-semibold text-gray-900">{getTitle()}</h1>
        </div>

        {/* Contenedor A4 */}
        <div
          className="bg-white shadow-lg mx-auto"
          style={{
            width: "210mm",
            minHeight: "297mm",
            maxWidth: "100%",
          }}
        >
          {getTemplate()}
        </div>
      </div>
    </div>
  )
}
