"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useRouter } from "next/navigation"

export default function PDFTemplatesPage() {
  const router = useRouter()

  const viewTemplate = (type: string, variant: number) => {
    router.push(`/dashboard/pdf-templates/${type}/${variant}`)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Modelos PDF</h1>
          <p className="text-muted-foreground">
            Visualiza los diferentes modelos de documentos disponibles para tu empresa
          </p>
        </div>

        <Tabs defaultValue="invoices" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="invoices">Facturas</TabsTrigger>
            <TabsTrigger value="quotes">Presupuestos</TabsTrigger>
            <TabsTrigger value="reports">Informes</TabsTrigger>
            <TabsTrigger value="reminders">Recordatorios</TabsTrigger>
          </TabsList>

          <TabsContent value="invoices" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => viewTemplate("invoice", 1)}
              >
                <CardHeader>
                  <CardTitle>Modelo 1 - Clásico</CardTitle>
                  <CardDescription>Diseño tradicional con énfasis en la información</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="aspect-[1/1.4] bg-muted rounded-lg flex items-center justify-center">
                    <p className="text-sm text-muted-foreground">Click para ver en A4</p>
                  </div>
                </CardContent>
              </Card>
              <Card
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => viewTemplate("invoice", 2)}
              >
                <CardHeader>
                  <CardTitle>Modelo 2 - Moderno</CardTitle>
                  <CardDescription>Diseño contemporáneo con colores corporativos</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="aspect-[1/1.4] bg-muted rounded-lg flex items-center justify-center">
                    <p className="text-sm text-muted-foreground">Click para ver en A4</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="quotes" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => viewTemplate("quote", 1)}
              >
                <CardHeader>
                  <CardTitle>Modelo 1 - Clásico</CardTitle>
                  <CardDescription>Presupuesto con diseño tradicional</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="aspect-[1/1.4] bg-muted rounded-lg flex items-center justify-center">
                    <p className="text-sm text-muted-foreground">Click para ver en A4</p>
                  </div>
                </CardContent>
              </Card>
              <Card
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => viewTemplate("quote", 2)}
              >
                <CardHeader>
                  <CardTitle>Modelo 2 - Moderno</CardTitle>
                  <CardDescription>Presupuesto con diseño contemporáneo</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="aspect-[1/1.4] bg-muted rounded-lg flex items-center justify-center">
                    <p className="text-sm text-muted-foreground">Click para ver en A4</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => viewTemplate("report", 1)}
              >
                <CardHeader>
                  <CardTitle>Modelo 1 - Clásico</CardTitle>
                  <CardDescription>Informe con diseño tradicional</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="aspect-[1/1.4] bg-muted rounded-lg flex items-center justify-center">
                    <p className="text-sm text-muted-foreground">Click para ver en A4</p>
                  </div>
                </CardContent>
              </Card>
              <Card
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => viewTemplate("report", 2)}
              >
                <CardHeader>
                  <CardTitle>Modelo 2 - Moderno</CardTitle>
                  <CardDescription>Informe con diseño contemporáneo</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="aspect-[1/1.4] bg-muted rounded-lg flex items-center justify-center">
                    <p className="text-sm text-muted-foreground">Click para ver en A4</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="reminders" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => viewTemplate("reminder", 1)}
              >
                <CardHeader>
                  <CardTitle>Modelo 1 - Clásico</CardTitle>
                  <CardDescription>Recordatorio con diseño tradicional</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="aspect-[1/1.4] bg-muted rounded-lg flex items-center justify-center">
                    <p className="text-sm text-muted-foreground">Click para ver en A4</p>
                  </div>
                </CardContent>
              </Card>
              <Card
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => viewTemplate("reminder", 2)}
              >
                <CardHeader>
                  <CardTitle>Modelo 2 - Moderno</CardTitle>
                  <CardDescription>Recordatorio con diseño contemporáneo</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="aspect-[1/1.4] bg-muted rounded-lg flex items-center justify-center">
                    <p className="text-sm text-muted-foreground">Click para ver en A4</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
