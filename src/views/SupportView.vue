<template>
  <div class="grid grid-2" style="gap: 22px; align-items: start;">
    <div class="card">
      <h2>Chamado de suporte</h2>
      <div class="field"><label>Assunto</label><input v-model="subject" /></div>
      <div class="field"><label>Descrição</label><textarea v-model="description"></textarea></div>
      <button class="primary" @click="sendTicket">Enviar chamado</button>
    </div>

    <div class="card">
      <h2>Chamados recentes</h2>
      <div v-if="tickets.length === 0">Nenhum chamado ainda.</div>
      <ul>
        <li v-for="ticket in tickets" :key="ticket.id" style="margin-bottom: 12px;">
          <strong>{{ ticket.subject }}</strong>
          <div>{{ ticket.description }}</div>
          <small>{{ ticket.status }} • {{ formatDate(ticket.createdAt) }}</small>
          <div style="margin-top: 8px; display: flex; gap: 8px; flex-wrap: wrap;">
            <button class="secondary" @click="changeStatus(ticket.id, 'in-progress')">Em andamento</button>
            <button class="secondary" @click="changeStatus(ticket.id, 'resolved')">Resolvido</button>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useInventoryStore } from '../stores/inventory';

const subject = ref('');
const description = ref('');
const inventory = useInventoryStore();

const sendTicket = () => {
  if (!subject.value || !description.value) {
    alert('Preencha assunto e descrição do chamado.');
    return;
  }
  inventory.createTicket(subject.value, description.value);
  subject.value = '';
  description.value = '';
};

const changeStatus = (id: string, status: 'open' | 'in-progress' | 'resolved') => {
  inventory.updateTicketStatus(id, status);
};

const formatDate = (value: string) => new Date(value).toLocaleString('pt-BR');
const tickets = inventory.tickets;
</script>
