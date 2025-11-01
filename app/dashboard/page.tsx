"use client"
import { DashboardLayout } from "@/components/dashboard-layout"
import { CardDescription } from "@/components/ui/card"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, DollarSign, Receipt } from "lucide-react"

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Panel de Control</h1>
          <p className="text-muted-foreground">Resumen general de tu sistema de facturación</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Facturas</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">245</div>
              <p className="text-xs text-muted-foreground">+12% desde el mes pasado</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Ingresos Totales</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">CHF 45,231</div>
              <p className="text-xs text-muted-foreground">+20% desde el mes pasado</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">IVA Total</CardTitle>
              <Receipt className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">CHF 3,664</div>
              <p className="text-xs text-muted-foreground">8.1% del total facturado</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Facturas Recientes</CardTitle>
              <CardDescription>Últimas facturas generadas en el sistema</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { id: "FAC-001", client: "Empresa ABC", amount: "$1,250", date: "22/10/2025" },
                  { id: "FAC-002", client: "Comercial XYZ", amount: "$890", date: "21/10/2025" },
                  { id: "FAC-003", client: "Servicios DEF", amount: "$2,100", date: "20/10/2025" },
                ].map((invoice) => (
                  <div key={invoice.id} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{invoice.id}</p>
                      <p className="text-xs text-muted-foreground">{invoice.client}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{invoice.amount}</p>
                      <p className="text-xs text-muted-foreground">{invoice.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Clientes Principales</CardTitle>
              <CardDescription>Clientes con mayor volumen de facturación</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Empresa ABC", invoices: 45, amount: "$12,500" },
                  { name: "Comercial XYZ", invoices: 32, amount: "$8,900" },
                  { name: "Servicios DEF", invoices: 28, amount: "$7,200" },
                ].map((client) => (
                  <div key={client.name} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{client.name}</p>
                      <p className="text-xs text-muted-foreground">{client.invoices} facturas</p>
                    </div>
                    <div className="text-sm font-medium">{client.amount}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
