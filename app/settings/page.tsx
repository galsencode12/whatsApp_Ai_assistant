'use client';

import { Save } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
          Paramètres
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Gérez les informations de votre boutique et vos préférences.
        </p>
      </div>

      <div className="bg-white shadow sm:rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg font-medium leading-6 text-gray-900">Profil de la boutique</h3>
          <div className="mt-2 max-w-xl text-sm text-gray-500">
            <p>Ces informations seront visibles par vos clients sur WhatsApp.</p>
          </div>
          <form className="mt-5 space-y-4">
            <div>
              <label htmlFor="store-name" className="block text-sm font-medium text-gray-700">
                Nom de la boutique
              </label>
              <input
                type="text"
                name="store-name"
                id="store-name"
                defaultValue="Boutique Dakar"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#25D366] focus:ring-[#25D366] sm:text-sm p-2 border"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                Numéro WhatsApp Business
              </label>
              <input
                type="tel"
                name="phone"
                id="phone"
                defaultValue="+221 77 123 45 67"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#25D366] focus:ring-[#25D366] sm:text-sm p-2 border"
              />
            </div>
            <div>
              <label htmlFor="currency" className="block text-sm font-medium text-gray-700">
                Devise par défaut
              </label>
              <select
                id="currency"
                name="currency"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#25D366] focus:ring-[#25D366] sm:text-sm p-2 border"
                defaultValue="XOF"
              >
                <option value="XOF">Franc CFA (XOF)</option>
                <option value="EUR">Euro (€)</option>
                <option value="USD">Dollar ($)</option>
              </select>
            </div>
            <div className="pt-4">
              <button
                type="button"
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#075E54] hover:bg-[#128C7E] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#25D366]"
              >
                <Save className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                Sauvegarder
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
