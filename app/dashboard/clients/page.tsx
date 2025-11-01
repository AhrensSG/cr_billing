"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Search, Pencil, Trash2 } from "lucide-react"
import { ClientDialog } from "@/components/client-dialog"

interface Client {
  id: string
  number: string
  name: string
  email: string
  phone: string
  address: string
}

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([
    {
      id: "1",
      number: "CLI-001",
      name: "Empresa ABC S.A.",
      email: "contacto@empresaabc.com",
      phone: "+1 234 567 890",
      address: "Calle Principal 123, Ciudad",
    },
    {
      id: "2",
      number: "CLI-002",
      name: "Comercial XYZ Ltda.",
      email: "info@comercialxyz.com",
      phone: "+1 234 567 891",
      address: "Avenida Central 456, Ciudad",
    },
    {
      id: "3",
      number: "CLI-003",
      name: "Servicios DEF Corp.",
      email: "ventas@serviciosdef.com",
      phone: "+1 234 567 892",
      address: "Boulevard Norte 789, Ciudad",
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingClient, setEditingClient] = useState<Client | null>(null)

  const filteredClients = clients.filter(
    (client) =>
      client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddClient = () => {
    setEditingClient(null)
    setDialogOpen(true)
  }

  const handleEditClient = (client: Client) => {
    setEditingClient(client)
    setDialogOpen(true)
  }

  const handleDeleteClient = (id: string) => {
    if (confirm("¿Estás seguro de que deseas eliminar este cliente?")) {
      setClients(clients.filter((c) => c.id !== id))
    }
  }

  const handleSaveClient = (client: Omit<Client, "id" | "number">) => {
    if (editingClient) {
      // Editar cliente existente
      setClients(clients.map((c) => (c.id === editingClient.id ? { ...c, ...client } : c)))
    } else {
      // Agregar nuevo cliente
      const newNumber = `CLI-${String(clients.length + 1).padStart(3, "0")}`
      const newClient: Client = {
        id: String(Date.now()),
        number: newNumber,
        ...client,
      }
      setClients([...clients, newClient])
    }
    setDialogOpen(false)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Clientes</h1>
            <p className="text-muted-foreground">Gestiona tu base de clientes</p>
          </div>
          <Button onClick={handleAddClient}>
            <Plus className="mr-2 h-4 w-4" />
            Nuevo Cliente
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Lista de Clientes</CardTitle>
            <CardDescription>Todos los clientes registrados en el sistema</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Buscar por nombre, número o email..."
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
                    <TableHead>Nombre</TableHead>
                    <TableHead className="hidden md:table-cell">Email</TableHead>
                    <TableHead className="hidden lg:table-cell">Teléfono</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredClients.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center text-muted-foreground">
                        No se encontraron clientes
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredClients.map((client) => (
                      <TableRow key={client.id}>
                        <TableCell className="font-medium">{client.number}</TableCell>
                        <TableCell>{client.name}</TableCell>
                        <TableCell className="hidden md:table-cell">{client.email}</TableCell>
                        <TableCell className="hidden lg:table-cell">{client.phone}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button variant="ghost" size="icon" onClick={() => handleEditClient(client)}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => handleDeleteClient(client.id)}>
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

      <ClientDialog open={dialogOpen} onOpenChange={setDialogOpen} client={editingClient} onSave={handleSaveClient} />
    </DashboardLayout>
  )
}
