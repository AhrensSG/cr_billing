"use client"

import Image from "next/image"

export function ReportTemplate1() {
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
          <h1 className="mb-2 text-2xl font-bold text-[#0055A4]">RAPPORT</h1>
          <p className="text-xs text-gray-600">N° RAP-2025-001</p>
          <p className="text-xs text-gray-600">Date: 22/10/2025</p>
        </div>
      </div>

      <div className="mb-8 rounded-lg bg-gray-50 p-4">
        <p className="mb-1 text-xs font-semibold text-gray-500">CLIENT:</p>
        <p className="font-semibold">M. Pierre Dubois</p>
        <p className="text-xs text-gray-600">Chemin des Fleurs 8</p>
        <p className="text-xs text-gray-600">1206 Genève</p>
      </div>

      <div className="mb-6">
        <h2 className="mb-3 border-b-2 border-[#0055A4] pb-2 text-base font-bold text-[#0055A4]">
          Rapport d'intervention - Maintenance annuelle
        </h2>

        <div className="mb-4 rounded-lg border-l-4 border-[#0055A4] bg-blue-50 p-4 text-xs leading-relaxed text-gray-700">
          <p className="mb-2">Monsieur Dubois,</p>
          <p className="mb-2">
            Suite à notre intervention du 22 octobre 2025, nous vous transmettons le rapport détaillé de la maintenance
            annuelle de votre système de chauffage.
          </p>
          <p>
            Cordialement, <span className="font-semibold">Luis Sotelo</span>
          </p>
        </div>

        <div className="space-y-4 text-xs">
          <div>
            <h3 className="mb-2 font-semibold text-gray-800">Travaux effectués:</h3>
            <ul className="list-inside list-disc space-y-1 text-gray-600">
              <li>Contrôle général de la chaudière à gaz</li>
              <li>Nettoyage du brûleur et des échangeurs</li>
              <li>Vérification des paramètres de combustion</li>
              <li>Contrôle de la pression du circuit de chauffage</li>
              <li>Test de sécurité et des dispositifs de régulation</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-2 font-semibold text-gray-800">État général:</h3>
            <p className="text-gray-600">
              L'installation est en bon état de fonctionnement. Tous les paramètres sont conformes aux normes en
              vigueur. Aucune anomalie détectée.
            </p>
          </div>

          <div>
            <h3 className="mb-2 font-semibold text-gray-800">Recommandations:</h3>
            <ul className="list-inside list-disc space-y-1 text-gray-600">
              <li>Prochaine maintenance recommandée dans 12 mois</li>
              <li>Surveiller la pression du circuit (doit rester entre 1 et 1.5 bar)</li>
              <li>Purger les radiateurs si nécessaire en début de saison</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mb-6 rounded-lg bg-green-50 p-4">
        <p className="text-center text-xs font-semibold text-green-700">
          ✓ Installation conforme - Prochaine maintenance: Octobre 2026
        </p>
      </div>

      <div className="border-t pt-4">
        <div className="mb-4 flex justify-center">
          <div className="text-center">
            <p className="mb-2 text-xs font-semibold text-gray-800">QR-Facture:</p>
            <img src="/qr-code.svg" alt="QR Code" width={80} height={80} className="mx-auto" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 text-xs text-gray-600">
          <div>
            <p className="font-semibold text-gray-800">Paiement:</p>
            <p>IBAN: CH66 0078 8000 0509 3996 2</p>
          </div>
          <div className="text-center">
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
