<script setup>
import { RouterView } from "vue-router";
import { useAuthStore } from "./stores/auth";
import { onMounted } from "vue";
import AppNavbar from "./components/AppNavbar.vue";

const authStore = useAuthStore();

onMounted(() => {
  authStore.checkAuth();
});
</script>

<template>
  <div class="app">
    <AppNavbar v-if="authStore.isAuthenticated" />
    <main
      class="main-content"
      :class="{ 'with-navbar': authStore.isAuthenticated }"
    >
      <RouterView v-slot="{ Component }">
        <Transition name="page-fade" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  background-color: #ffffff;
  background-image: radial-gradient(#e5e7eb 1px, transparent 1px);
  background-size: 24px 24px;
}

.main-content {
  min-height: 100vh;
}

.main-content.with-navbar {
  padding-top: 70px;
}
</style>
