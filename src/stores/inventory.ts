import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

type Item = {
  id: string;
  name: string;
  category: string;
  quantity: number;
  location: string;
  notes: string;
};

type HistoryEvent = {
  id: string;
  type: 'create' | 'withdraw' | 'update';
  itemId: string;
  itemName: string;
  quantity: number;
  timestamp: string;
  user: string;
  notes: string;
};

type Ticket = {
  id: string;
  subject: string;
  description: string;
  status: 'open' | 'in-progress' | 'resolved';
  createdAt: string;
  updatedAt: string;
};

const makeId = () => Math.random().toString(36).slice(2, 10);

export const useInventoryStore = defineStore('inventory', () => {
  const items = ref<Item[]>([
    {
      id: 'A1',
      name: 'Mouse sem fio',
      category: 'Periféricos',
      quantity: 18,
      location: 'Estoque principal',
      notes: 'Bom estado',
    },
    {
      id: 'B2',
      name: 'Teclado mecânico',
      category: 'Periféricos',
      quantity: 10,
      location: 'Estoque secundário',
      notes: 'Switch azul',
    },
  ]);

  const history = ref<HistoryEvent[]>([]);
  const tickets = ref<Ticket[]>([]);

  const totalItems = computed(() => items.value.length);
  const totalQuantity = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0));
  const lowStockItems = computed(() => items.value.filter((item) => item.quantity <= 5));

  const addItem = (data: Omit<Item, 'id'>) => {
    const newItem: Item = { id: makeId().toUpperCase(), ...data };
    items.value.unshift(newItem);
    history.value.unshift({
      id: makeId(),
      type: 'create',
      itemId: newItem.id,
      itemName: newItem.name,
      quantity: newItem.quantity,
      timestamp: new Date().toISOString(),
      user: 'Admin',
      notes: 'Cadastro de item',
    });
  };

  const updateItem = (id: string, data: Partial<Omit<Item, 'id'>>) => {
    const item = items.value.find((item) => item.id === id);
    if (!item) return;
    Object.assign(item, data);
    history.value.unshift({
      id: makeId(),
      type: 'update',
      itemId: item.id,
      itemName: item.name,
      quantity: item.quantity,
      timestamp: new Date().toISOString(),
      user: 'Admin',
      notes: 'Atualização de item',
    });
  };

  const withdrawItem = (id: string, amount: number, notes: string) => {
    const item = items.value.find((item) => item.id === id);
    if (!item || amount <= 0) return;
    item.quantity = Math.max(0, item.quantity - amount);
    history.value.unshift({
      id: makeId(),
      type: 'withdraw',
      itemId: item.id,
      itemName: item.name,
      quantity: amount,
      timestamp: new Date().toISOString(),
      user: 'Admin',
      notes,
    });
  };

  const createTicket = (subject: string, description: string) => {
    const ticket: Ticket = {
      id: makeId().toUpperCase(),
      subject,
      description,
      status: 'open',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    tickets.value.unshift(ticket);
  };

  const updateTicketStatus = (id: string, status: Ticket['status']) => {
    const ticket = tickets.value.find((ticket) => ticket.id === id);
    if (!ticket) return;
    ticket.status = status;
    ticket.updatedAt = new Date().toISOString();
  };

  return {
    items,
    history,
    tickets,
    totalItems,
    totalQuantity,
    lowStockItems,
    addItem,
    updateItem,
    withdrawItem,
    createTicket,
    updateTicketStatus,
  };
});
