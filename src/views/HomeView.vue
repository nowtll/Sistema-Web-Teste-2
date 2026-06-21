<template>
  <div class="grid grid-2" style="align-items: start;">
    <div class="card">
      <h2>Resumo do estoque</h2>
      <p>Total de itens: <strong>{{ totalItems }}</strong></p>
      <p>Quantidade total: <strong>{{ totalQuantity }}</strong></p>
      <p>Itens com pouco estoque: <strong>{{ lowStockItems.length }}</strong></p>
      <ul>
        <li v-for="item in lowStockItems" :key="item.id">
          {{ item.name }} — {{ item.quantity }} unidades
        </li>
      </ul>
    </div>

    <div class="card">
      <h2>Atalhos rápidos</h2>
      <div class="grid grid-2" style="gap: 12px;">
        <button class="primary" @click="navigate('/items')">Gerenciar itens</button>
        <button class="secondary" @click="navigate('/history')">Ver histórico</button>
        <button class="secondary" @click="navigate('/support')">Abrir chamado</button>
      </div>
    </div>

    <div class="card" style="grid-column: span 2;">
      <h2>Últimas movimentações</h2>
      <div v-if="history.length === 0">Nenhuma movimentação registrada.</div>
      <ul v-else>
        <li v-for="event in history.slice(0, 6)" :key="event.id">
          <strong>{{ event.type.toUpperCase() }}</strong> — {{ event.itemName }} ({{ event.quantity }})
          <div>{{ formatDate(event.timestamp) }} • {{ event.notes }}</div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useInventoryStore } from '../stores/inventory';

const inventory = useInventoryStore();
const router = useRouter();

const navigate = (path: string) => router.push(path);
const formatDate = (value: string) => new Date(value).toLocaleString('pt-BR');
</script>
