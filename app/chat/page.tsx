'use client';

import { useState } from 'react';
import { Search, MoreVertical, Paperclip, Smile, Send, Bot, User } from 'lucide-react';

const contacts = [
  { id: 1, name: 'Fatou Diop', message: 'Je veux acheter la robe rouge.', time: '10:42', unread: 2, status: 'IA' },
  { id: 2, name: 'Moussa Ndiaye', message: 'Est-ce que vous livrez à Pikine ?', time: 'Hier', unread: 0, status: 'Humain' },
  { id: 3, name: 'Awa Sow', message: 'Merci pour la livraison !', time: 'Hier', unread: 0, status: 'IA' },
  { id: 4, name: 'Cheikh Fall', message: 'Comment payer par Wave ?', time: 'Lundi', unread: 1, status: 'Humain' },
];

const messages = [
  { id: 1, sender: 'bot', text: 'Bonjour ! Bienvenue sur Boutique Dakar. Comment puis-je vous aider aujourd\'hui ?', time: '10:30' },
  { id: 2, sender: 'user', text: 'Je cherche une robe pour un mariage.', time: '10:32' },
  { id: 3, sender: 'bot', text: 'Super ! Nous avons plusieurs modèles. Préférez-vous une robe longue ou courte ?', time: '10:32' },
  { id: 4, sender: 'user', text: 'Longue, de couleur rouge si possible.', time: '10:35' },
  { id: 5, sender: 'bot', text: 'Voici notre sélection de robes longues rouges :\n1. Robe "Dakar Élégance" - 25,000 FCFA\n2. Robe "Soirée Teranga" - 30,000 FCFA', time: '10:36' },
  { id: 6, sender: 'user', text: 'Je veux acheter la robe rouge "Dakar Élégance".', time: '10:42' },
];

export default function ChatPage() {
  const [activeContact, setActiveContact] = useState(contacts[0]);
  const [isHumanMode, setIsHumanMode] = useState(false);

  return (
    <div className="flex h-[calc(100vh-8rem)] overflow-hidden rounded-lg bg-white shadow-lg border border-gray-200">
      {/* Sidebar Contacts */}
      <div className="w-1/3 border-r border-gray-200 bg-white flex flex-col">
        <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-800">Conversations</h2>
          <div className="flex space-x-2">
            <button className="text-gray-500 hover:text-gray-700"><MoreVertical size={20} /></button>
          </div>
        </div>
        <div className="p-3 bg-white">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-[#25D366] focus:border-[#25D366] sm:text-sm"
              placeholder="Rechercher ou démarrer une discussion"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {contacts.map((contact) => (
            <div
              key={contact.id}
              onClick={() => setActiveContact(contact)}
              className={`flex items-center p-3 cursor-pointer hover:bg-gray-50 border-b border-gray-100 ${
                activeContact.id === contact.id ? 'bg-gray-100' : ''
              }`}
            >
              <div className="h-12 w-12 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 font-bold text-lg">
                {contact.name.charAt(0)}
              </div>
              <div className="ml-4 flex-1">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-md font-medium text-gray-900">{contact.name}</h3>
                  <span className="text-xs text-gray-500">{contact.time}</span>
                </div>
                <div className="flex justify-between items-center mt-1">
                  <p className="text-sm text-gray-500 truncate w-40">{contact.message}</p>
                  <div className="flex items-center space-x-2">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                      contact.status === 'IA' ? 'bg-blue-100 text-blue-800' : 'bg-orange-100 text-orange-800'
                    }`}>
                      {contact.status}
                    </span>
                    {contact.unread > 0 && (
                      <span className="bg-[#25D366] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                        {contact.unread}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-[#E5DDD5]">
        {/* Chat Header */}
        <div className="p-4 bg-white border-b border-gray-200 flex justify-between items-center shadow-sm z-10">
          <div className="flex items-center">
            <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 font-bold">
              {activeContact.name.charAt(0)}
            </div>
            <div className="ml-3">
              <h2 className="text-md font-semibold text-gray-900">{activeContact.name}</h2>
              <p className="text-xs text-green-600">En ligne</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setIsHumanMode(false)}
                className={`flex items-center px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  !isHumanMode ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Bot size={16} className="mr-2" />
                Mode IA
              </button>
              <button
                onClick={() => setIsHumanMode(true)}
                className={`flex items-center px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  isHumanMode ? 'bg-white shadow-sm text-orange-600' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <User size={16} className="mr-2" />
                Mode Humain
              </button>
            </div>
            <button className="text-gray-500 hover:text-gray-700"><Search size={20} /></button>
            <button className="text-gray-500 hover:text-gray-700"><MoreVertical size={20} /></button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")', backgroundSize: 'cover' }}>
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-start' : 'justify-end'}`}>
              <div className={`max-w-[70%] rounded-lg p-3 shadow-sm relative ${
                msg.sender === 'user' ? 'bg-white rounded-tl-none' : 'bg-[#DCF8C6] rounded-tr-none'
              }`}>
                {msg.sender === 'bot' && (
                  <div className="flex items-center mb-1 space-x-1">
                    <Bot size={12} className="text-blue-500" />
                    <span className="text-[10px] font-bold text-blue-500 uppercase">Assistant IA</span>
                  </div>
                )}
                <p className="text-sm text-gray-800 whitespace-pre-wrap">{msg.text}</p>
                <span className="text-[10px] text-gray-500 float-right mt-1 ml-2">{msg.time}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        {isHumanMode ? (
          <div className="p-3 bg-gray-50 border-t border-gray-200 flex items-center space-x-2">
            <button className="p-2 text-gray-500 hover:text-gray-700 rounded-full hover:bg-gray-200 transition-colors">
              <Smile size={24} />
            </button>
            <button className="p-2 text-gray-500 hover:text-gray-700 rounded-full hover:bg-gray-200 transition-colors">
              <Paperclip size={24} />
            </button>
            <input
              type="text"
              className="flex-1 py-2 px-4 border border-gray-300 rounded-full focus:outline-none focus:ring-1 focus:ring-[#25D366] focus:border-[#25D366]"
              placeholder="Tapez un message..."
            />
            <button className="p-2 bg-[#25D366] text-white rounded-full hover:bg-[#128C7E] transition-colors shadow-sm">
              <Send size={20} className="ml-1" />
            </button>
          </div>
        ) : (
          <div className="p-4 bg-gray-50 border-t border-gray-200 text-center">
            <p className="text-sm text-gray-500 flex items-center justify-center">
              <Bot size={16} className="mr-2 text-blue-500" />
              L&apos;IA gère actuellement cette conversation. Passez en mode humain pour répondre.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
