<template>
  <div class="grid" style="gap: 22px;">
    <div class="card">
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;">
        <div>
          <h2>Controle de itens</h2>
          <p>Cadastre, edite e retire produtos do estoque.</p>
        </div>
        <button class="primary" @click="resetForm">Novo item</button>
      </div>

      <div class="grid grid-3" style="gap: 16px; margin-top: 18px;">
        <div class="field"><label>Nome</label><input v-model="form.name" /></div>
        <div class="field"><label>Categoria</label><input v-model="form.category" /></div>
        <div class="field"><label>Localização</label><input v-model="form.location" /></div>
        <div class="field"><label>Quantidade</label><input type="number" min="0" v-model.number="form.quantity" /></div>
        <div class="field" style="grid-column: span 3;"><label>Observações</label><textarea v-model="form.notes"></textarea></div>
      </div>

      <div style="display: flex; gap: 12px; flex-wrap: wrap; margin-top: 12px;">
        <button class="primary" @click="submitForm">Salvar item</button>
        <button class="secondary" @click="resetForm" type="button">Limpar</button>
      </div>
    </div>

    <div class="card">
      <h2>Lista de itens</h2>
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Categoria</th>
              <th>Qtd</th>
              <th>Local</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in inventory.items" :key="item.id">
              <td>{{ item.id }}</td>
              <td>{{ item.name }}</td>
              <td>{{ item.category }}</td>
              <td>{{ item.quantity }}</td>
              <td>{{ item.location }}</td>
              <td style="display: flex; gap: 8px; flex-wrap: wrap;">
                <button class="secondary" @click="edit(item)">Editar</button>
                <button class="secondary" @click="withdraw(item)">Retirar</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { useInventoryStore } from '../stores/inventory';

const inventory = useInventoryStore();

const initialForm = {
  id: '',
  name: '',
  category: '',
  quantity: 0,
  location: '',
  notes: '',
};

const form = reactive({ ...initialForm });

const resetForm = () => {
  Object.assign(form, initialForm);
};

const submitForm = () => {
  if (!form.name || !form.category || !form.location) {
    alert('Preencha nome, categoria e localização.');
    return;
  }

  if (form.id) {
    inventory.updateItem(form.id, {
      name: form.name,
      category: form.category,
      quantity: form.quantity,
      location: form.location,
      notes: form.notes,
    });
  } else {
    inventory.addItem({
      name: form.name,
      category: form.category,
      quantity: form.quantity,
      location: form.location,
      notes: form.notes,
    });
  }
  resetForm();
};

const edit = (item: any) => {
  Object.assign(form, item);
};

const withdraw = (item: any) => {
  const amount = Number(prompt('Quantas unidades deseja retirar?', '1'));
  if (!amount || amount <= 0) return;
  inventory.withdrawItem(item.id, amount, 'Retirada manual');
};
</script>
