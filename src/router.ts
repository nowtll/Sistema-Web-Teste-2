import HomeView from './views/HomeView.vue';
import ItemsView from './views/ItemsView.vue';
import SupportView from './views/SupportView.vue';
import HistoryView from './views/HistoryView.vue';

export default [
  { path: '/', name: 'home', component: HomeView },
  { path: '/items', name: 'items', component: ItemsView },
  { path: '/history', name: 'history', component: HistoryView },
  { path: '/support', name: 'support', component: SupportView },
];
