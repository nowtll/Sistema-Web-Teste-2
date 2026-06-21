<template>
  <div class="app-shell">
    <aside class="sidebar">
      <h1>Inventário</h1>
      <nav>
        <router-link to="/">Dashboard</router-link>
        <router-link to="/items">Itens</router-link>
        <router-link to="/history">Histórico</router-link>
        <router-link to="/support">Suporte</router-link>
      </nav>
    </aside>

    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.app-shell {
  display: grid;
  grid-template-columns: 260px 1fr;
  min-height: 100vh;
}

.sidebar {
  padding: 28px;
  background: #1f2937;
  color: #f9fafb;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.sidebar h1 {
  margin: 0;
  font-size: 1.8rem;
}

.sidebar nav {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sidebar a {
  color: #d1d5db;
  text-decoration: none;
  font-weight: 600;
  padding: 12px 14px;
  border-radius: 8px;
}

.sidebar a.router-link-active {
  background: #4b5563;
  color: #fff;
}

.content {
  padding: 28px;
  background: #f3f4f6;
}
</style>
