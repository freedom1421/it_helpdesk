<template>
    <nav class="bg-white shadow top-0 sticky left-0 w-full z-50">
        <div class="max-w-6xl mx-auto flex items-center justify-between p-4">

            <h1 class="text-xl font-bold text-blue-600">
                IT Helpdesk
            </h1>

            <div class="flex gap-6 items-center">
                <router-link to="/" class="hover:text-blue-600">
                    Home
                </router-link>

                <router-link to="/ticket" class="hover:text-blue-600">
                    Ticket
                </router-link>

                <router-link to="/dashboard" class="hover:text-blue-600">
                    Dashboard
                </router-link>

                <router-link to="/login" class="bg-blue-600 text-white px-4 py-2 rounded">
                    Login
                </router-link>
            </div>

        </div>
    </nav>
</template>