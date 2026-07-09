<template>
  <div class="min-h-[80vh] flex items-center justify-center">
    <div class="w-full max-w-md border rounded-xl shadow p-8">
      <h1 class="text-3xl font-bold text-center mb-2"> Login </h1>
      <p class="text-center text-gray-500 mb-6"> IT Helpdesk System </p>
      <form @submit.prevent="login" class="space-y-4">
        <div> <label class="block mb-1">Username</label> <input v-model="username" type="text"
            class="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Username" /> </div>
        <div> <label class="block mb-1">Password</label> <input v-model="password" type="password"
            class="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Password" /> </div> <button type="submit"
          class="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"> Login </button>
      </form>
    </div>
  </div>
</template>
<script setup>import { ref } from "vue"
const username = ref("")
const password = ref("")
const login = () => {
  console.log({
    username: username.value, password: password.value,
  }) // ต่อ API ตรงนี้ 
} </script>
