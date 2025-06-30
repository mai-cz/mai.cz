import React, { useState, useEffect } from 'react';
import { Search, Eye, Trash2, Calendar, User, Mail, MessageSquare, Filter, RefreshCw } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { formatDistanceToNow } from 'date-fns';
import { cs } from 'date-fns/locale';

interface Message {
  id: string;
  user_id: string;
  sender_name: string;
  sender_email: string;
  message: string;
  is_read: boolean;
  is_replied: boolean;
  admin_reply?: string;
  replied_at?: string;
  replied_by?: string;
  created_at: string;
  updated_at: string;
}

interface FilterOptions {
  status: 'all' | 'read' | 'unread';
  dateRange: string;
  searchTerm: string;
}

const AdminMessagesManagement: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [filters, setFilters] = useState<FilterOptions>({
    status: 'all',
    dateRange: '',
    searchTerm: ''
  });
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [messageToDelete, setMessageToDelete] = useState<string | null>(null);

  const MESSAGES_PER_PAGE = 10;

  // Načtení zpráv z databáze
  const fetchMessages = async () => {
    try {
      setLoading(true);
      let query = supabase
        .from('admin_messages')
        .select('*', { count: 'exact' });

      // Aplikování filtrů
      if (filters.status === 'read') {
        query = query.eq('is_read', true);
      } else if (filters.status === 'unread') {
        query = query.eq('is_read', false);
      }

             if (filters.searchTerm) {
         query = query.or(`sender_name.ilike.%${filters.searchTerm}%,sender_email.ilike.%${filters.searchTerm}%,message.ilike.%${filters.searchTerm}%,admin_reply.ilike.%${filters.searchTerm}%`);
       }

      if (filters.dateRange) {
        const days = parseInt(filters.dateRange);
        const fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - days);
        query = query.gte('created_at', fromDate.toISOString());
      }

      const from = (currentPage - 1) * MESSAGES_PER_PAGE;
      const to = from + MESSAGES_PER_PAGE - 1;

      const { data, error, count } = await query
        .order('created_at', { ascending: false })
        .range(from, to);

      if (error) {
        console.error('Chyba při načítání zpráv:', error);
        return;
      }

      setMessages(data || []);
      setTotalCount(count || 0);
    } catch (error) {
      console.error('Chyba při načítání zpráv:', error);
    } finally {
      setLoading(false);
    }
  };

  // Načtení zpráv při změně filtrů nebo stránky
  useEffect(() => {
    fetchMessages();
  }, [filters, currentPage]);

  // Označení zprávy jako přečtená
  const markAsRead = async (messageId: string) => {
    try {
      const { error } = await supabase
        .from('admin_messages')
        .update({ is_read: true })
        .eq('id', messageId);

      if (error) {
        console.error('Chyba při označování zprávy:', error);
        return;
      }

      // Aktualizace lokálního stavu
      setMessages(messages.map(msg => 
        msg.id === messageId ? { ...msg, is_read: true } : msg
      ));

      if (selectedMessage && selectedMessage.id === messageId) {
        setSelectedMessage({ ...selectedMessage, is_read: true });
      }
    } catch (error) {
      console.error('Chyba při označování zprávy:', error);
    }
  };

  // Smazání zprávy
  const deleteMessage = async (messageId: string) => {
    try {
      const { error } = await supabase
        .from('admin_messages')
        .delete()
        .eq('id', messageId);

      if (error) {
        console.error('Chyba při mazání zprávy:', error);
        return;
      }

      // Aktualizace lokálního stavu
      setMessages(messages.filter(msg => msg.id !== messageId));
      
      if (selectedMessage && selectedMessage.id === messageId) {
        setSelectedMessage(null);
      }

      setTotalCount(prev => prev - 1);
    } catch (error) {
      console.error('Chyba při mazání zprávy:', error);
    }
  };

  const handleDeleteClick = (messageId: string) => {
    setMessageToDelete(messageId);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (messageToDelete) {
      deleteMessage(messageToDelete);
      setMessageToDelete(null);
      setIsDeleteDialogOpen(false);
    }
  };

  const resetFilters = () => {
    setFilters({
      status: 'all',
      dateRange: '',
      searchTerm: ''
    });
    setCurrentPage(1);
  };

  const unreadCount = messages.filter(msg => !msg.is_read).length;
  const totalPages = Math.ceil(totalCount / MESSAGES_PER_PAGE);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Správa zpráv</h2>
          <p className="text-gray-600 mt-1">
            Celkem {totalCount} zpráv
            {unreadCount > 0 && (
              <span className="ml-2 px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                {unreadCount} nepřečtených
              </span>
            )}
          </p>
        </div>
        <button
          onClick={fetchMessages}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Obnovit
        </button>
      </div>

      {/* Filtry */}
      <div className="bg-white p-4 rounded-lg shadow-sm border">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Vyhledávání */}
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Hledat v zprávách..."
              value={filters.searchTerm}
              onChange={(e) => setFilters({ ...filters, searchTerm: e.target.value })}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Status */}
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value as FilterOptions['status'] })}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">Všechny zprávy</option>
            <option value="unread">Nepřečtené</option>
            <option value="read">Přečtené</option>
          </select>

          {/* Datum */}
          <select
            value={filters.dateRange}
            onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Všechna data</option>
            <option value="1">Dnes</option>
            <option value="7">Posledních 7 dní</option>
            <option value="30">Posledních 30 dní</option>
            <option value="90">Posledních 90 dní</option>
          </select>

          {/* Reset */}
          <button
            onClick={resetFilters}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Filter className="w-4 h-4" />
            Resetovat
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Seznam zpráv */}
        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-2 text-gray-600">Načítání zpráv...</p>
            </div>
          ) : messages.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <MessageSquare className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <p>Žádné zprávy nebyly nalezeny</p>
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                  selectedMessage?.id === message.id
                    ? 'border-blue-500 bg-blue-50'
                    : message.is_read
                    ? 'border-gray-200 bg-white hover:bg-gray-50'
                    : 'border-yellow-200 bg-yellow-50 hover:bg-yellow-100'
                }`}
                onClick={() => {
                  setSelectedMessage(message);
                  if (!message.is_read) {
                    markAsRead(message.id);
                  }
                }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <User className="w-4 h-4 text-gray-400" />
                      <span className="font-medium text-gray-900 truncate">
                        {message.sender_name}
                      </span>
                      {!message.is_read && (
                        <span className="flex-shrink-0 w-2 h-2 bg-blue-600 rounded-full"></span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600 truncate">
                        {message.sender_email}
                      </span>
                    </div>
                                         <div className="flex items-center gap-2 mb-1">
                       {message.is_replied && (
                         <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                           Odpovězeno
                         </span>
                       )}
                     </div>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {message.message}
                    </p>
                    <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                      <Calendar className="w-3 h-3" />
                      {formatDistanceToNow(new Date(message.created_at), {
                        addSuffix: true,
                        locale: cs
                      })}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedMessage(message);
                      }}
                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Zobrazit detail"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteClick(message.id);
                      }}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Smazat zprávu"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}

          {/* Stránkování */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 bg-white border border-gray-200 rounded-lg">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-700">
                  Stránka {currentPage} z {totalPages}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Předchozí
                </button>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Další
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Detail zprávy */}
        <div className="bg-white rounded-lg shadow-sm border">
          {selectedMessage ? (
            <div className="p-6">
                             <div className="border-b pb-4 mb-4">
                 <h3 className="text-lg font-semibold text-gray-900">
                   Zpráva od {selectedMessage.sender_name}
                 </h3>
                <div className="mt-2 space-y-1">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <User className="w-4 h-4" />
                    <span className="font-medium">{selectedMessage.sender_name}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Mail className="w-4 h-4" />
                    <a 
                      href={`mailto:${selectedMessage.sender_email}`}
                      className="text-blue-600 hover:underline"
                    >
                      {selectedMessage.sender_email}
                    </a>
                  </div>
                                     {selectedMessage.is_replied && selectedMessage.admin_reply && (
                     <div className="flex items-center gap-2 text-sm text-gray-600">
                       <span className="w-4 h-4 text-center">✅</span>
                       <span className="text-green-600">Odpovězeno {selectedMessage.replied_at ? new Date(selectedMessage.replied_at).toLocaleDateString('cs-CZ') : ''}</span>
                     </div>
                   )}
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar className="w-4 h-4" />
                    {new Date(selectedMessage.created_at).toLocaleString('cs-CZ')}
                  </div>
                </div>
              </div>
              
                             <div className="prose max-w-none">
                 <p className="text-gray-900 whitespace-pre-wrap">
                   {selectedMessage.message}
                 </p>
                 
                 {selectedMessage.admin_reply && (
                   <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                     <p className="text-sm font-medium text-green-800 mb-2">Vaše odpověď:</p>
                     <p className="text-gray-900 whitespace-pre-wrap">
                       {selectedMessage.admin_reply}
                     </p>
                     {selectedMessage.replied_at && (
                       <p className="text-xs text-green-600 mt-2">
                         Odesláno {new Date(selectedMessage.replied_at).toLocaleString('cs-CZ')}
                       </p>
                     )}
                   </div>
                 )}
               </div>

              {/* Akce */}
              <div className="mt-6 flex items-center gap-3 pt-4 border-t">
                                 <a
                   href={`mailto:${selectedMessage.sender_email}?subject=Re: Vaše zpráva`}
                   className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                 >
                  <Mail className="w-4 h-4" />
                  Odpovědět
                </a>
                <button
                  onClick={() => handleDeleteClick(selectedMessage.id)}
                  className="flex items-center gap-2 px-4 py-2 text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Smazat
                </button>
              </div>
            </div>
          ) : (
            <div className="p-6 text-center text-gray-500">
              <MessageSquare className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <p>Vyberte zprávu pro zobrazení detailu</p>
            </div>
          )}
        </div>
      </div>

      {/* Dialog pro potvrzení smazání */}
      {isDeleteDialogOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Potvrdit smazání
            </h3>
            <p className="text-gray-600 mb-6">
              Opravdu chcete smazat tuto zprávu? Tato akce nelze vrátit zpět.
            </p>
            <div className="flex items-center gap-3 justify-end">
              <button
                onClick={() => setIsDeleteDialogOpen(false)}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Zrušit
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Smazat
              </button>
            </div>
          </div>
        </div>
      )}
         </div>
   );
};

export default AdminMessagesManagement; 