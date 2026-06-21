<template>
  <div class="card">
    <h2>Histórico de movimentações</h2>
    <p>Veja as últimas entradas, alterações e retiradas do estoque.</p>
    <div class="table-wrapper" style="margin-top: 18px;">
      <table>
        <thead>
          <tr>
            <th>Tipo</th>
            <th>Item</th>
            <th>Qtd</th>
            <th>Usuário</th>
            <th>Notas</th>
            <th>Data</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="event in inventory.history" :key="event.id">
            <td>{{ event.type }}</td>
            <td>{{ event.itemName }}</td>
            <td>{{ event.quantity }}</td>
            <td>{{ event.user }}</td>
            <td>{{ event.notes }}</td>
            <td>{{ formatDate(event.timestamp) }}</td>
          </tr>
          <tr v-if="inventory.history.length === 0">
            <td colspan="6">Nenhuma movimentação encontrada.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useInventoryStore } from '../stores/inventory';
const inventory = useInventoryStore();
const formatDate = (value: string) => new Date(value).toLocaleString('pt-BR');
</script>
