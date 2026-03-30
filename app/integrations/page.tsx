'use client';

import { CheckCircle2, XCircle, ExternalLink } from 'lucide-react';

const integrations = [
  {
    category: 'E-commerce',
    items: [
      { name: 'Shopify', description: 'Synchronisez votre catalogue et vos commandes.', status: 'connected', logo: 'https://cdn.worldvectorlogo.com/logos/shopify.svg' },
      { name: 'WooCommerce', description: 'Connectez votre boutique WordPress.', status: 'disconnected', logo: 'https://cdn.worldvectorlogo.com/logos/woocommerce.svg' },
    ]
  },
  {
    category: 'Communication',
    items: [
      { name: 'WhatsApp Business API', description: 'Canal principal pour l\'IA.', status: 'connected', logo: 'https://cdn.worldvectorlogo.com/logos/whatsapp-icon.svg' },
    ]
  },
  {
    category: 'Paiement (Sénégal)',
    items: [
      { name: 'Wave', description: 'Paiement mobile rapide et sécurisé.', status: 'connected', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Wave_Mobile_Money_logo.png/1200px-Wave_Mobile_Money_logo.png' },
      { name: 'Orange Money', description: 'Acceptez les paiements OM.', status: 'connected', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Orange_logo.svg/1024px-Orange_logo.svg.png' },
      { name: 'Stripe', description: 'Paiement par carte bancaire.', status: 'disconnected', logo: 'https://cdn.worldvectorlogo.com/logos/stripe-4.svg' },
    ]
  }
];

export default function IntegrationsPage() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
          Intégrations
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Connectez vos outils préférés pour automatiser votre flux de travail.
        </p>
      </div>

      <div className="space-y-8">
        {integrations.map((section) => (
          <div key={section.category}>
            <h3 className="text-lg font-medium leading-6 text-gray-900 mb-4">{section.category}</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {section.items.map((item) => (
                <div
                  key={item.name}
                  className="relative flex items-center space-x-3 rounded-lg border border-gray-300 bg-white px-6 py-5 shadow-sm focus-within:ring-2 focus-within:ring-[#25D366] focus-within:ring-offset-2 hover:border-gray-400"
                >
                  <div className="flex-shrink-0">
                    <img className="h-10 w-10 object-contain" src={item.logo} alt={item.name} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <a href="#" className="focus:outline-none">
                      <span className="absolute inset-0" aria-hidden="true" />
                      <p className="text-sm font-medium text-gray-900">{item.name}</p>
                      <p className="truncate text-sm text-gray-500">{item.description}</p>
                    </a>
                    <div className="mt-2 flex items-center text-xs">
                      {item.status === 'connected' ? (
                        <>
                          <CheckCircle2 className="mr-1.5 h-4 w-4 text-green-500" />
                          <span className="text-green-700 font-medium">Connecté</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="mr-1.5 h-4 w-4 text-gray-400" />
                          <span className="text-gray-500 font-medium">Non connecté</span>
                        </>
                      )}
                    </div>
                  </div>
                  {item.status === 'disconnected' && (
                    <div className="flex-shrink-0">
                      <button
                        type="button"
                        className="inline-flex items-center rounded-md border border-transparent bg-[#F0F2F5] px-2.5 py-1.5 text-xs font-medium text-[#075E54] hover:bg-[#DCF8C6] focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
                      >
                        Connecter
                      </button>
                    </div>
                  )}
                  {item.status === 'connected' && (
                    <div className="flex-shrink-0">
                      <button
                        type="button"
                        className="inline-flex items-center rounded-md border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
                      >
                        Gérer
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 bg-[#DCF8C6] rounded-lg p-6 border border-[#25D366]">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <ExternalLink className="h-6 w-6 text-[#075E54]" aria-hidden="true" />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-[#075E54]">API Développeur</h3>
            <div className="mt-2 text-sm text-[#128C7E]">
              <p>
                Vous utilisez une plateforme e-commerce personnalisée (Laravel, Prestashop) ? 
                Consultez notre documentation API pour intégrer AI Commerce Assistant à votre système.
              </p>
            </div>
            <div className="mt-4">
              <a
                href="#"
                className="inline-flex items-center rounded-md border border-transparent bg-[#075E54] px-3 py-2 text-sm font-medium leading-4 text-white shadow-sm hover:bg-[#128C7E] focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
              >
                Voir la documentation
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
