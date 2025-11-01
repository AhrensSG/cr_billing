"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Plus, FileText, FileCheck, FileBarChart, Bell } from "lucide-react"
import { UniversalDocumentDialog } from "@/components/universal-document-dialog"

type DocumentType = "invoice" | "quote" | "report" | "reminder"

export function CreateMenu() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [documentType, setDocumentType] = useState<DocumentType>("invoice")

  const handleCreateDocument = (type: DocumentType) => {
    setDocumentType(type)
    setDialogOpen(true)
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button className="w-full">
            <Plus className="mr-2 h-4 w-4" />
            Crear
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-56">
          <DropdownMenuItem onClick={() => handleCreateDocument("invoice")}>
            <FileText className="mr-2 h-4 w-4" />
            Factura
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleCreateDocument("quote")}>
            <FileCheck className="mr-2 h-4 w-4" />
            Presupuesto
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleCreateDocument("report")}>
            <FileBarChart className="mr-2 h-4 w-4" />
            Informe
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleCreateDocument("reminder")}>
            <Bell className="mr-2 h-4 w-4" />
            Recordatorio
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <UniversalDocumentDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        documentType={documentType}
        onSave={(data) => {
          console.log("[v0] Documento guardado:", data)
          setDialogOpen(false)
        }}
      />
    </>
  )
}
