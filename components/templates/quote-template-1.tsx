"use client"

import Image from "next/image"

export function QuoteTemplate1() {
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
          <h1 className="mb-2 text-2xl font-bold text-[#0055A4]">DEVIS</h1>
          <p className="text-xs text-gray-600">N° DEV-2025-001</p>
          <p className="text-xs text-gray-600">Date: 22/10/2025</p>
          <p className="text-xs text-gray-600">Valable jusqu'au: 22/11/2025</p>
        </div>
      </div>

      <div className="mb-8 rounded-lg bg-gray-50 p-4">
        <p className="mb-1 text-xs font-semibold text-gray-500">CLIENT:</p>
        <p className="font-semibold">Mme. Sophie Martin</p>
        <p className="text-xs text-gray-600">Avenue du Lac 12</p>
        <p className="text-xs text-gray-600">1207 Genève</p>
      </div>

      <div className="mb-6 rounded-lg border-l-4 border-[#0055A4] bg-blue-50 p-4 text-xs leading-relaxed text-gray-700">
        <p className="mb-2">Madame, Monsieur,</p>
        <p className="mb-2">
          Suite à votre demande, nous avons le plaisir de vous présenter notre devis pour les travaux de rénovation de
          votre système de chauffage.
        </p>
        <p>
          Cordialement, <span className="font-semibold">Luis Sotelo</span>
        </p>
      </div>

      <table className="mb-6 w-full">
        <thead>
          <tr className="border-b-2 border-[#0055A4] bg-gray-50">
            <th className="p-2 text-left text-xs font-semibold">Description</th>
            <th className="p-2 text-right text-xs font-semibold">Qté</th>
            <th className="p-2 text-right text-xs font-semibold">Prix Unit.</th>
            <th className="p-2 text-right text-xs font-semibold">Total</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b">
            <td className="p-2 text-xs">Pompe à chaleur air-eau haute performance</td>
            <td className="p-2 text-right text-xs">1</td>
            <td className="p-2 text-right text-xs">CHF 8,500.00</td>
            <td className="p-2 text-right text-xs">CHF 8,500.00</td>
          </tr>
          <tr className="border-b">
            <td className="p-2 text-xs">Installation et raccordement</td>
            <td className="p-2 text-right text-xs">1</td>
            <td className="p-2 text-right text-xs">CHF 2,200.00</td>
            <td className="p-2 text-right text-xs">CHF 2,200.00</td>
          </tr>
          <tr className="border-b">
            <td className="p-2 text-xs">Thermostat intelligent connecté</td>
            <td className="p-2 text-right text-xs">1</td>
            <td className="p-2 text-right text-xs">CHF 450.00</td>
            <td className="p-2 text-right text-xs">CHF 450.00</td>
          </tr>
        </tbody>
      </table>

      <div className="mb-8 ml-auto w-64">
        <div className="flex justify-between border-b py-1 text-xs">
          <span>Sous-total:</span>
          <span>CHF 11,150.00</span>
        </div>
        <div className="flex justify-between border-b py-1 text-xs">
          <span>TVA (8.1%):</span>
          <span>CHF 903.15</span>
        </div>
        <div className="flex justify-between bg-[#0055A4] py-2 text-sm font-bold text-white">
          <span className="pl-2">TOTAL:</span>
          <span className="pr-2">CHF 12,053.15</span>
        </div>
      </div>

      <div className="mb-6 border-t pt-4">
        <div className="grid grid-cols-3 gap-4 text-xs text-gray-600">
          <div>
            <p className="mb-1 font-semibold text-gray-800">Informations de paiement:</p>
            <p>IBAN: CH66 0078 8000 0509 3996 2</p>
            <p>N° TVA: CHE-262.852.387</p>
          </div>
          <div className="text-center">
            <p className="mb-2 font-semibold text-gray-800">QR-Facture:</p>
            <img src="/qr-code.svg" alt="QR Code" width={80} height={80} className="mx-auto" />
          </div>
          <div className="text-right">
            <p className="mb-1 font-semibold text-gray-800">Contact:</p>
            <p>078 863 97 31</p>
            <p>info@chaleur-re.ch</p>
            <p>chaleur-re.ch</p>
          </div>
        </div>
      </div>

      <div className="text-xs text-gray-600">
        <p className="mb-2 font-semibold">Conditions:</p>
        <p>• Devis valable 30 jours</p>
        <p>• Acompte de 30% à la commande</p>
        <p>• Délai d'exécution: 2-3 semaines</p>
      </div>
    </div>
  )
}
