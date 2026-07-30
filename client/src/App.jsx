import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Toast from './components/Toast';

import Dashboard from './pages/Dashboard';
import TicketListPage from './pages/TicketListPage';
import TicketDetailPage from './pages/TicketDetailPage';
import CreateTicketPage from './pages/CreateTicketPage';

import { api } from './services/api';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedTicketId, setSelectedTicketId] = useState(null);
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    try {
      const data = await api.getUsers();
      setUsers(data);
      if (data.length > 0) {
        setCurrentUser(data[0]); // Default to first user (Admin)
      }
    } catch (err) {
      console.error('Failed to load users:', err);
    }
  }

  function handleSelectTicket(id) {
    setSelectedTicketId(id);
    setActiveTab('detail');
  }

  function handleTicketCreated(newId) {
    setSelectedTicketId(newId);
    setActiveTab('detail');
  }

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab !== 'detail') setSelectedTicketId(null);
        }}
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
        users={users}
      />

      {/* Main Wrapper */}
      <div className="main-wrapper">
        <Header currentUser={currentUser} />

        <main className="content-area">
          {activeTab === 'dashboard' && (
            <Dashboard
              setActiveTab={setActiveTab}
              onSelectTicket={handleSelectTicket}
            />
          )}

          {activeTab === 'tickets' && (
            <TicketListPage
              onSelectTicket={handleSelectTicket}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === 'detail' && selectedTicketId && (
            <TicketDetailPage
              ticketId={selectedTicketId}
              onBack={() => setActiveTab('tickets')}
              currentUser={currentUser}
              users={users}
              setToast={setToast}
            />
          )}

          {activeTab === 'create' && (
            <CreateTicketPage
              onBack={() => setActiveTab('tickets')}
              onCreated={handleTicketCreated}
              currentUser={currentUser}
              users={users}
              setToast={setToast}
            />
          )}
        </main>
      </div>

      {/* Global Toast Notification */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
