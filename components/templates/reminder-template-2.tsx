"use client"

import Image from "next/image"

export function ReminderTemplate2() {
  return (
    <div className="w-full overflow-hidden rounded-lg border bg-white shadow-sm">
      <div className="bg-gradient-to-r from-[#EF4135] to-[#EF4135]/80 p-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <Image src="/logo-icon.png" alt="CR Logo" width={60} height={60} className="mb-2" />
            <h1 className="text-2xl font-bold">RAPPEL DE PAIEMENT</h1>
            <p className="text-sm opacity-90">N° REM-2025-001</p>
          </div>
          <div className="text-right text-sm">
            <p className="font-semibold">Chaleur et Rénovations SARL</p>
            <p className="mt-2 text-xs opacity-90">Date: 22/10/2025</p>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="mb-6 rounded-lg border-l-4 border-[#0055A4] bg-blue-50 p-4">
          <p className="mb-1 text-xs font-semibold text-gray-500">DESTINATAIRE:</p>
          <p className="font-semibold">M. André Leroy</p>
          <p className="text-xs text-gray-600">Boulevard des Philosophes 22, 1205 Genève</p>
        </div>

        <div className="mb-6 text-xs leading-relaxed text-gray-700">
          <p className="mb-2">Monsieur Leroy,</p>
          <p className="mb-2">
            Nous vous rappelons que la facture N° FAC-2025-045 d'un montant de CHF 3,245.50 émise le 22 septembre 2025
            reste impayée à ce jour.
          </p>
          <p className="mb-2">
            Nous vous remercions de bien vouloir procéder au règlement dans les meilleurs délais. Si vous avez déjà
            effectué ce paiement, veuillez ne pas tenir compte de ce rappel.
          </p>
          <p>
            Cordialement, <span className="font-semibold">Luis Sotelo</span>
          </p>
        </div>

        <div className="mb-6 overflow-hidden rounded-lg border-2 border-[#EF4135]">
          <div className="bg-gradient-to-r from-[#EF4135] to-[#EF4135]/80 p-3 text-center text-white">
            <p className="text-sm font-bold">MONTANT DÛ</p>
          </div>
          <div className="bg-red-50 p-6">
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="font-semibold text-gray-600">Facture:</p>
                <p className="font-bold text-gray-800">N° FAC-2025-045</p>
              </div>
              <div>
                <p className="font-semibold text-gray-600">Date d'émission:</p>
                <p className="font-bold text-gray-800">22/09/2025</p>
              </div>
              <div>
                <p className="font-semibold text-gray-600">Date d'échéance:</p>
                <p className="font-bold text-[#EF4135]">22/10/2025 (Échue)</p>
              </div>
              <div className="flex items-center justify-end">
                <div className="text-right">
                  <p className="text-xs font-semibold text-gray-600">Total:</p>
                  <p className="text-2xl font-bold text-[#EF4135]">CHF 3,245.50</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6 rounded-lg bg-gradient-to-r from-[#0055A4] to-[#0055A4]/80 p-4 text-white">
          <div className="mb-4 flex justify-center">
            <div className="text-center">
              <p className="mb-2 text-xs font-semibold">QR-Facture:</p>
              <div className="rounded-lg bg-white p-2">
                <img src="/qr-code.svg" alt="QR Code" width={100} height={100} className="mx-auto" />
              </div>
            </div>
          </div>
          <h3 className="mb-3 text-sm font-bold">Informations de paiement</h3>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <p className="opacity-90">IBAN:</p>
              <p className="font-semibold">CH66 0078 8000 0509 3996 2</p>
            </div>
            <div>
              <p className="opacity-90">Référence:</p>
              <p className="font-semibold">FAC-2025-045</p>
            </div>
          </div>
        </div>

        <div className="rounded-lg bg-gray-50 p-4 text-xs">
          <div className="grid grid-cols-2 gap-4 text-gray-600">
            <div>
              <p className="font-semibold text-[#0055A4]">Contact:</p>
              <p>078 863 97 31</p>
              <p>info@chaleur-re.ch</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-[#0055A4]">Entreprise:</p>
              <p>TVA: CHE-262.852.387</p>
              <p>chaleur-re.ch</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
