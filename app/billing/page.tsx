'use client';

import { Check } from 'lucide-react';

const tiers = [
  {
    name: 'Starter',
    id: 'tier-starter',
    href: '#',
    priceMonthly: '15,000 FCFA',
    description: 'Idéal pour les petits e-commerçants qui se lancent sur WhatsApp.',
    features: ['Jusqu\'à 500 conversations/mois', 'Intégration Shopify', 'Paiement Wave & OM', 'Support par email'],
    mostPopular: false,
  },
  {
    name: 'Pro',
    id: 'tier-pro',
    href: '#',
    priceMonthly: '45,000 FCFA',
    description: 'Pour les boutiques en croissance avec un volume de ventes important.',
    features: [
      'Conversations illimitées',
      'Intégration Shopify & WooCommerce',
      'Paiement Wave, OM & Stripe',
      'Transfert vers agent humain',
      'Support prioritaire 24/7',
    ],
    mostPopular: true,
  },
];

export default function BillingPage() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
          Facturation et Abonnements
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Gérez votre abonnement AI Commerce Assistant.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow p-6 mb-8">
        <h3 className="text-lg font-medium text-gray-900">Plan actuel : Pro</h3>
        <p className="mt-1 text-sm text-gray-500">
          Votre prochain prélèvement de 45,000 FCFA aura lieu le 15 novembre 2023.
        </p>
        <div className="mt-4">
          <button className="text-sm text-red-600 hover:text-red-800 font-medium">
            Annuler l&apos;abonnement
          </button>
        </div>
      </div>

      <div className="isolate mx-auto grid max-w-md grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-2">
        {tiers.map((tier) => (
          <div
            key={tier.id}
            className={`rounded-3xl p-8 ring-1 xl:p-10 ${
              tier.mostPopular ? 'ring-2 ring-[#25D366] bg-[#DCF8C6]/20' : 'ring-gray-200 bg-white'
            }`}
          >
            <div className="flex items-center justify-between gap-x-4">
              <h3
                id={tier.id}
                className={`text-lg font-semibold leading-8 ${
                  tier.mostPopular ? 'text-[#075E54]' : 'text-gray-900'
                }`}
              >
                {tier.name}
              </h3>
              {tier.mostPopular ? (
                <p className="rounded-full bg-[#25D366]/10 px-2.5 py-1 text-xs font-semibold leading-5 text-[#075E54]">
                  Le plus populaire
                </p>
              ) : null}
            </div>
            <p className="mt-4 text-sm leading-6 text-gray-600">{tier.description}</p>
            <p className="mt-6 flex items-baseline gap-x-1">
              <span className="text-4xl font-bold tracking-tight text-gray-900">{tier.priceMonthly}</span>
              <span className="text-sm font-semibold leading-6 text-gray-600">/mois</span>
            </p>
            <a
              href={tier.href}
              aria-describedby={tier.id}
              className={`mt-6 block rounded-md px-3 py-2 text-center text-sm font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                tier.mostPopular
                  ? 'bg-[#25D366] text-white shadow-sm hover:bg-[#128C7E] focus-visible:outline-[#25D366]'
                  : 'text-[#075E54] ring-1 ring-inset ring-[#128C7E] hover:ring-[#075E54]'
              }`}
            >
              {tier.mostPopular ? 'Plan actuel' : 'Changer de plan'}
            </a>
            <ul role="list" className="mt-8 space-y-3 text-sm leading-6 text-gray-600 xl:mt-10">
              {tier.features.map((feature) => (
                <li key={feature} className="flex gap-x-3">
                  <Check className="h-6 w-5 flex-none text-[#25D366]" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
