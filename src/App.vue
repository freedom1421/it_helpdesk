<script setup>
import Navbar from './components/navbar.vue';
import Footer from './components/footer.vue';

</script>

<template>
  <div class="min-h-screen flex flex-col">
    <Navbar />
    <main class="flex-1">
      <router-view />
    </main>
    <Footer />
  </div>
</template>

<style scoped></style>
