"use client"

import Image from "next/image"

export function ReportTemplate2() {
  return (
    <div className="w-full overflow-hidden rounded-lg border bg-white shadow-sm">
      <div className="bg-gradient-to-r from-[#0055A4] to-[#EF4135] p-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <Image src="/logo-icon.png" alt="CR Logo" width={60} height={60} className="mb-2" />
            <h1 className="text-2xl font-bold">RAPPORT D'INTERVENTION</h1>
            <p className="text-sm opacity-90">N° RAP-2025-001</p>
          </div>
          <div className="text-right text-sm">
            <p className="font-semibold">Chaleur et Rénovations SARL</p>
            <p className="mt-2 text-xs opacity-90">Date: 22/10/2025</p>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="mb-6 rounded-lg border-l-4 border-[#EF4135] bg-red-50 p-4">
          <p className="mb-1 text-xs font-semibold text-gray-500">CLIENT:</p>
          <p className="font-semibold">M. Pierre Dubois</p>
          <p className="text-xs text-gray-600">Chemin des Fleurs 8, 1206 Genève</p>
        </div>

        <div className="mb-6 text-xs leading-relaxed text-gray-700">
          <p className="mb-2">Monsieur Dubois,</p>
          <p>
            Suite à notre intervention du 22 octobre 2025, nous vous transmettons le rapport détaillé de la maintenance
            annuelle de votre système de chauffage.
          </p>
        </div>

        <div className="mb-6 space-y-4">
          <div className="rounded-lg border border-[#0055A4] bg-blue-50 p-4">
            <h3 className="mb-2 text-sm font-bold text-[#0055A4]">Travaux effectués</h3>
            <ul className="list-inside list-disc space-y-1 text-xs text-gray-700">
              <li>Contrôle général de la chaudière à gaz</li>
              <li>Nettoyage du brûleur et des échangeurs</li>
              <li>Vérification des paramètres de combustion</li>
              <li>Contrôle de la pression du circuit de chauffage</li>
              <li>Test de sécurité et des dispositifs de régulation</li>
            </ul>
          </div>

          <div className="rounded-lg border border-gray-300 bg-white p-4">
            <h3 className="mb-2 text-sm font-bold text-gray-800">État général</h3>
            <p className="text-xs text-gray-700">
              L'installation est en bon état de fonctionnement. Tous les paramètres sont conformes aux normes en
              vigueur. Aucune anomalie détectée.
            </p>
          </div>

          <div className="rounded-lg border border-[#EF4135] bg-red-50 p-4">
            <h3 className="mb-2 text-sm font-bold text-[#EF4135]">Recommandations</h3>
            <ul className="list-inside list-disc space-y-1 text-xs text-gray-700">
              <li>Prochaine maintenance recommandée dans 12 mois</li>
              <li>Surveiller la pression du circuit (1-1.5 bar)</li>
              <li>Purger les radiateurs si nécessaire</li>
            </ul>
          </div>
        </div>

        <div className="mb-6 rounded-lg bg-gradient-to-r from-green-500 to-green-600 p-4 text-center text-white">
          <p className="text-sm font-bold">✓ Installation conforme</p>
          <p className="text-xs">Prochaine maintenance: Octobre 2026</p>
        </div>

        <div className="mb-4 rounded-lg bg-gray-50 p-4">
          <div className="mb-4 flex justify-center">
            <div className="text-center">
              <p className="mb-2 text-xs font-semibold text-[#0055A4]">QR-Facture:</p>
              <img src="/qr-code.svg" alt="QR Code" width={100} height={100} className="mx-auto" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-xs text-gray-600">
            <div>
              <p className="font-semibold text-[#0055A4]">Paiement:</p>
              <p>IBAN: CH66 0078 8000 0509 3996 2</p>
            </div>
            <div className="text-center">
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
