'use client';

import { useState } from 'react';
import { Save, Bot, MessageSquare, ShieldAlert, BookOpen } from 'lucide-react';

export default function AIConfigPage() {
  const [activeTab, setActiveTab] = useState('personality');

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
          Configuration de l&apos;IA
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Personnalisez le comportement de votre assistant virtuel sur WhatsApp.
        </p>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('personality')}
              className={`w-1/4 py-4 px-1 text-center border-b-2 font-medium text-sm flex justify-center items-center ${
                activeTab === 'personality'
                  ? 'border-[#25D366] text-[#128C7E]'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Bot className="mr-2 h-5 w-5" />
              Personnalité
            </button>
            <button
              onClick={() => setActiveTab('messages')}
              className={`w-1/4 py-4 px-1 text-center border-b-2 font-medium text-sm flex justify-center items-center ${
                activeTab === 'messages'
                  ? 'border-[#25D366] text-[#128C7E]'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <MessageSquare className="mr-2 h-5 w-5" />
              Messages Types
            </button>
            <button
              onClick={() => setActiveTab('knowledge')}
              className={`w-1/4 py-4 px-1 text-center border-b-2 font-medium text-sm flex justify-center items-center ${
                activeTab === 'knowledge'
                  ? 'border-[#25D366] text-[#128C7E]'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <BookOpen className="mr-2 h-5 w-5" />
              Base de Connaissances
            </button>
            <button
              onClick={() => setActiveTab('fallback')}
              className={`w-1/4 py-4 px-1 text-center border-b-2 font-medium text-sm flex justify-center items-center ${
                activeTab === 'fallback'
                  ? 'border-[#25D366] text-[#128C7E]'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <ShieldAlert className="mr-2 h-5 w-5" />
              Règles de Transfert
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'personality' && (
            <div className="space-y-6">
              <div>
                <label htmlFor="ai-name" className="block text-sm font-medium text-gray-700">Nom de l&apos;Assistant</label>
                <input
                  type="text"
                  name="ai-name"
                  id="ai-name"
                  defaultValue="Ami"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#25D366] focus:ring-[#25D366] sm:text-sm p-2 border"
                />
              </div>
              <div>
                <label htmlFor="tone" className="block text-sm font-medium text-gray-700">Tonalité de la conversation</label>
                <select
                  id="tone"
                  name="tone"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#25D366] focus:ring-[#25D366] sm:text-sm p-2 border"
                  defaultValue="friendly"
                >
                  <option value="professional">Professionnel et formel</option>
                  <option value="friendly">Amical et chaleureux (Recommandé)</option>
                  <option value="humorous">Décontracté avec de l&apos;humour</option>
                </select>
                <p className="mt-2 text-sm text-gray-500">L&apos;IA utilisera des expressions locales sénégalaises (ex: &quot;Nangadef&quot;, &quot;Jerejef&quot;) si le contexte s&apos;y prête.</p>
              </div>
              <div>
                <label htmlFor="prompt" className="block text-sm font-medium text-gray-700">Instructions personnalisées (Prompt système)</label>
                <textarea
                  id="prompt"
                  name="prompt"
                  rows={4}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#25D366] focus:ring-[#25D366] sm:text-sm p-2 border"
                  defaultValue="Tu es Ami, l'assistante virtuelle de Boutique Dakar. Tu es polie, chaleureuse et tu aides les clients à trouver des vêtements. Tu proposes toujours le paiement par Wave ou Orange Money à la fin de la commande."
                />
              </div>
            </div>
          )}

          {activeTab === 'messages' && (
            <div className="space-y-6">
              <div>
                <label htmlFor="welcome" className="block text-sm font-medium text-gray-700">Message de bienvenue</label>
                <textarea
                  id="welcome"
                  name="welcome"
                  rows={3}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#25D366] focus:ring-[#25D366] sm:text-sm p-2 border"
                  defaultValue="Bonjour ! 👋 Bienvenue sur Boutique Dakar. Que recherchez-vous aujourd'hui ?"
                />
              </div>
              <div>
                <label htmlFor="fallback-msg" className="block text-sm font-medium text-gray-700">Message d&apos;attente (Transfert à un humain)</label>
                <textarea
                  id="fallback-msg"
                  name="fallback-msg"
                  rows={3}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#25D366] focus:ring-[#25D366] sm:text-sm p-2 border"
                  defaultValue="Je vous mets en relation avec un de nos conseillers. Un instant s'il vous plaît..."
                />
              </div>
            </div>
          )}

          {activeTab === 'knowledge' && (
            <div className="space-y-6">
              <p className="text-sm text-gray-500">Ajoutez ici les informations que l&apos;IA doit connaître pour répondre aux questions fréquentes.</p>
              
              <div className="space-y-4">
                <div className="border rounded-md p-4 relative">
                  <button className="absolute top-2 right-2 text-red-500 text-sm hover:underline">Supprimer</button>
                  <label className="block text-sm font-medium text-gray-700">Question / Sujet</label>
                  <input type="text" defaultValue="Quels sont les délais de livraison ?" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#25D366] focus:ring-[#25D366] sm:text-sm p-2 border mb-2" />
                  <label className="block text-sm font-medium text-gray-700">Réponse de l&apos;IA</label>
                  <textarea rows={2} defaultValue="Nous livrons à Dakar en 24h (2000 FCFA) et dans les régions en 48h-72h (3000 FCFA via GP)." className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#25D366] focus:ring-[#25D366] sm:text-sm p-2 border" />
                </div>

                <div className="border rounded-md p-4 relative">
                  <button className="absolute top-2 right-2 text-red-500 text-sm hover:underline">Supprimer</button>
                  <label className="block text-sm font-medium text-gray-700">Question / Sujet</label>
                  <input type="text" defaultValue="Politique de retour" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#25D366] focus:ring-[#25D366] sm:text-sm p-2 border mb-2" />
                  <label className="block text-sm font-medium text-gray-700">Réponse de l&apos;IA</label>
                  <textarea rows={2} defaultValue="Les retours sont acceptés sous 48h si l'article n'a pas été porté. Les frais de retour sont à la charge du client." className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#25D366] focus:ring-[#25D366] sm:text-sm p-2 border" />
                </div>

                <button className="mt-2 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-[#128C7E] bg-[#DCF8C6] hover:bg-[#cbf1b0]">
                  + Ajouter une règle
                </button>
              </div>
            </div>
          )}

          {activeTab === 'fallback' && (
            <div className="space-y-6">
              <p className="text-sm text-gray-500">Définissez quand l&apos;IA doit passer le relais à un agent humain.</p>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input id="rule-1" name="rule-1" type="checkbox" defaultChecked className="focus:ring-[#25D366] h-4 w-4 text-[#25D366] border-gray-300 rounded" />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="rule-1" className="font-medium text-gray-700">Demande explicite du client</label>
                    <p className="text-gray-500">Si le client demande &quot;parler à un humain&quot;, &quot;service client&quot;, etc.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input id="rule-2" name="rule-2" type="checkbox" defaultChecked className="focus:ring-[#25D366] h-4 w-4 text-[#25D366] border-gray-300 rounded" />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="rule-2" className="font-medium text-gray-700">Incompréhension répétée</label>
                    <p className="text-gray-500">Si l&apos;IA ne comprend pas la demande après 2 tentatives.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input id="rule-3" name="rule-3" type="checkbox" className="focus:ring-[#25D366] h-4 w-4 text-[#25D366] border-gray-300 rounded" />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="rule-3" className="font-medium text-gray-700">Montant de commande élevé</label>
                    <p className="text-gray-500">Transférer si le panier dépasse un certain montant.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-8 pt-5 border-t border-gray-200 flex justify-end">
            <button
              type="button"
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#075E54] hover:bg-[#128C7E] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#25D366]"
            >
              <Save className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
              Enregistrer les modifications
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
