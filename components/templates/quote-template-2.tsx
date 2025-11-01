"use client"

import Image from "next/image"

export function QuoteTemplate2() {
  return (
    <div className="w-full overflow-hidden rounded-lg border bg-white shadow-sm">
      <div className="bg-gradient-to-r from-[#0055A4] to-[#EF4135] p-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <Image src="/logo-icon.png" alt="CR Logo" width={60} height={60} className="mb-2" />
            <h1 className="text-2xl font-bold">DEVIS</h1>
            <p className="text-sm opacity-90">N° DEV-2025-001</p>
          </div>
          <div className="text-right text-sm">
            <p className="font-semibold">Chaleur et Rénovations SARL</p>
            <p className="mt-2 text-xs opacity-90">Date: 22/10/2025</p>
            <p className="text-xs opacity-90">Valable: 30 jours</p>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="mb-6 rounded-lg border-l-4 border-[#EF4135] bg-red-50 p-4">
          <p className="mb-1 text-xs font-semibold text-gray-500">CLIENT:</p>
          <p className="font-semibold">Mme. Sophie Martin</p>
          <p className="text-xs text-gray-600">Avenue du Lac 12, 1207 Genève</p>
        </div>

        <div className="mb-6 text-xs leading-relaxed text-gray-700">
          <p className="mb-2">Madame, Monsieur,</p>
          <p>
            Suite à votre demande, nous avons le plaisir de vous présenter notre devis pour les travaux de rénovation de
            votre système de chauffage.
          </p>
        </div>

        <div className="mb-6 overflow-hidden rounded-lg border">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-[#0055A4] to-[#0055A4]/80 text-white">
                <th className="p-3 text-left text-xs font-semibold">Description</th>
                <th className="p-3 text-right text-xs font-semibold">Qté</th>
                <th className="p-3 text-right text-xs font-semibold">Prix</th>
                <th className="p-3 text-right text-xs font-semibold">Total</th>
              </tr>
            </thead>
            <tbody className="text-xs">
              <tr className="border-b bg-white">
                <td className="p-3">Pompe à chaleur air-eau haute performance</td>
                <td className="p-3 text-right">1</td>
                <td className="p-3 text-right">CHF 8,500.00</td>
                <td className="p-3 text-right font-semibold">CHF 8,500.00</td>
              </tr>
              <tr className="border-b bg-gray-50">
                <td className="p-3">Installation et raccordement</td>
                <td className="p-3 text-right">1</td>
                <td className="p-3 text-right">CHF 2,200.00</td>
                <td className="p-3 text-right font-semibold">CHF 2,200.00</td>
              </tr>
              <tr className="bg-white">
                <td className="p-3">Thermostat intelligent connecté</td>
                <td className="p-3 text-right">1</td>
                <td className="p-3 text-right">CHF 450.00</td>
                <td className="p-3 text-right font-semibold">CHF 450.00</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mb-6 ml-auto w-72 overflow-hidden rounded-lg border">
          <div className="flex justify-between bg-gray-50 p-3 text-xs">
            <span>Sous-total:</span>
            <span className="font-semibold">CHF 11,150.00</span>
          </div>
          <div className="flex justify-between bg-white p-3 text-xs">
            <span>TVA (8.1%):</span>
            <span className="font-semibold">CHF 903.15</span>
          </div>
          <div className="flex justify-between bg-gradient-to-r from-[#EF4135] to-[#EF4135]/80 p-3 text-sm font-bold text-white">
            <span>TOTAL:</span>
            <span>CHF 12,053.15</span>
          </div>
        </div>

        <div className="mb-4 rounded-lg bg-gray-50 p-4">
          <div className="mb-4 flex items-center justify-center">
            <div className="text-center">
              <p className="mb-2 text-xs font-semibold text-[#0055A4]">QR-Facture:</p>
              <img src="/qr-code.svg" alt="QR Code" width={100} height={100} className="mx-auto" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-xs">
            <div>
              <p className="mb-1 font-semibold text-[#0055A4]">Paiement:</p>
              <p className="text-gray-600">IBAN: CH66 0078 8000 0509 3996 2</p>
            </div>
            <div>
              <p className="mb-1 font-semibold text-[#0055A4]">Contact:</p>
              <p className="text-gray-600">078 863 97 31</p>
              <p className="text-gray-600">info@chaleur-re.ch</p>
            </div>
            <div>
              <p className="mb-1 font-semibold text-[#0055A4]">Entreprise:</p>
              <p className="text-gray-600">N° TVA: CHE-262.852.387</p>
              <p className="text-gray-600">Grand Lancy, Suisse</p>
            </div>
          </div>
        </div>

        <div className="rounded-lg bg-white p-4 text-xs">
          <p className="mb-2 font-semibold text-[#0055A4]">Conditions du devis:</p>
          <div className="grid grid-cols-2 gap-2 text-gray-600">
            <p>• Valable 30 jours</p>
            <p>• Acompte: 30% à la commande</p>
            <p>• Délai: 2-3 semaines</p>
            <p>• Garantie: 2 ans</p>
          </div>
        </div>
      </div>
    </div>
  )
}
