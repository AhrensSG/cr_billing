"use client"

import Image from "next/image"

export function ReminderTemplate1() {
  return (
    <div className="w-full rounded-lg border bg-white p-8 text-sm shadow-sm">
      <div className="mb-8 flex items-start justify-between">
        <div>
          <Image src="/logo-full.png" alt="Chaleur et Rénovations" width={280} height={80} className="mb-4" />
          <div className="text-xs text-gray-600">
            <p className="font-semibold">Installation de chauffage - sanitaire</p>
            <p>Avenue Eugene Lance 74</p>
            <p>CP 1212 Grand Lancy</p>
          </div>
        </div>
        <div className="text-right">
          <h1 className="mb-2 text-2xl font-bold text-[#EF4135]">RAPPEL</h1>
          <p className="text-xs text-gray-600">N° REM-2025-001</p>
          <p className="text-xs text-gray-600">Date: 22/10/2025</p>
        </div>
      </div>

      <div className="mb-8 rounded-lg bg-gray-50 p-4">
        <p className="mb-1 text-xs font-semibold text-gray-500">DESTINATAIRE:</p>
        <p className="font-semibold">M. André Leroy</p>
        <p className="text-xs text-gray-600">Boulevard des Philosophes 22</p>
        <p className="text-xs text-gray-600">1205 Genève</p>
      </div>

      <div className="mb-6 rounded-lg border-l-4 border-[#EF4135] bg-red-50 p-4">
        <h2 className="mb-3 text-base font-bold text-[#EF4135]">Rappel de paiement - Facture N° FAC-2025-045</h2>
        <div className="text-xs leading-relaxed text-gray-700">
          <p className="mb-2">Monsieur Leroy,</p>
          <p className="mb-2">
            Nous vous rappelons que la facture N° FAC-2025-045 d'un montant de CHF 3,245.50 émise le 22 septembre 2025
            reste impayée à ce jour.
          </p>
          <p className="mb-2">
            Nous vous remercions de bien vouloir procéder au règlement dans les meilleurs délais. Si vous avez déjà
            effectué ce paiement, veuillez ne pas tenir compte de ce rappel.
          </p>
          <p className="mb-2">Pour toute question concernant cette facture, n'hésitez pas à nous contacter.</p>
          <p>Cordialement,</p>
          <p className="font-semibold">Luis Sotelo</p>
        </div>
      </div>

      <div className="mb-6 rounded-lg border-2 border-[#EF4135] bg-red-50 p-4">
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <p className="font-semibold text-gray-800">Facture:</p>
            <p className="text-gray-600">N° FAC-2025-045</p>
          </div>
          <div>
            <p className="font-semibold text-gray-800">Date d'émission:</p>
            <p className="text-gray-600">22/09/2025</p>
          </div>
          <div>
            <p className="font-semibold text-gray-800">Date d'échéance:</p>
            <p className="font-bold text-[#EF4135]">22/10/2025</p>
          </div>
          <div>
            <p className="font-semibold text-gray-800">Montant dû:</p>
            <p className="text-lg font-bold text-[#EF4135]">CHF 3,245.50</p>
          </div>
        </div>
      </div>

      <div className="mb-6 rounded-lg bg-gray-50 p-4">
        <div className="mb-4 flex justify-center">
          <div className="text-center">
            <p className="mb-2 text-xs font-semibold text-gray-800">QR-Facture:</p>
            <img src="/qr-code.svg" alt="QR Code" width={90} height={90} className="mx-auto" />
          </div>
        </div>
        <h3 className="mb-2 text-xs font-semibold text-gray-800">Informations de paiement:</h3>
        <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
          <div>
            <p className="font-semibold">IBAN:</p>
            <p>CH66 0078 8000 0509 3996 2</p>
          </div>
          <div>
            <p className="font-semibold">Référence:</p>
            <p>FAC-2025-045</p>
          </div>
        </div>
      </div>

      <div className="border-t pt-4 text-xs text-gray-600">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="font-semibold text-gray-800">Contact:</p>
            <p>Tél: 078 863 97 31</p>
            <p>Email: info@chaleur-re.ch</p>
          </div>
          <div className="text-right">
            <p className="font-semibold text-gray-800">Entreprise:</p>
            <p>N° TVA: CHE-262.852.387</p>
            <p>chaleur-re.ch</p>
          </div>
        </div>
      </div>
    </div>
  )
}
