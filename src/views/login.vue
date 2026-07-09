
<template>
  <!-- Hero -->
  <section class="bg-slate-100 py-24">
    <div class="max-w-6xl mx-auto px-6 text-center">

      <h1 class="text-5xl font-bold mb-4">
        IT Helpdesk System
      </h1>

      <p class="text-gray-600 text-lg mb-8">
        ระบบแจ้งปัญหา ติดตามสถานะ และจัดการงาน IT ภายในองค์กร
      </p>

      <div class="flex justify-center gap-4">
        <router-link to="/ticket" class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          แจ้งปัญหา
        </router-link>

        <router-link to="/dashboard" class="border px-6 py-3 rounded-lg hover:bg-gray-100">
          Dashboard
        </router-link>
      </div>

    </div>
  </section>

  <!-- Features -->
  <section class="max-w-6xl mx-auto py-16 px-6">

    <h2 class="text-3xl font-bold text-center mb-10">
      Features
    </h2>

    <div class="grid md:grid-cols-3 gap-6">

      <div class="border rounded-xl p-6 shadow-sm">
        <div class="text-4xl mb-4">📝</div>
        <h3 class="font-bold text-xl mb-2">
          Create Ticket
        </h3>
        <p class="text-gray-600">
          แจ้งปัญหาเกี่ยวกับ Hardware, Software และ Network
        </p>
      </div>

      <div class="border rounded-xl p-6 shadow-sm">
        <div class="text-4xl mb-4">📊</div>
        <h3 class="font-bold text-xl mb-2">
          Track Status
        </h3>
        <p class="text-gray-600">
          ตรวจสอบสถานะ Ticket ได้แบบ Real-time
        </p>
      </div>

      <div class="border rounded-xl p-6 shadow-sm">
        <div class="text-4xl mb-4">👨‍💻</div>
        <h3 class="font-bold text-xl mb-2">
          IT Support
        </h3>
        <p class="text-gray-600">
          เจ้าหน้าที่สามารถจัดการและปิดงานได้อย่างรวดเร็ว
        </p>
      </div>

    </div>

  </section>

  <!-- Statistics -->
  <section class="bg-blue-600 text-white py-16">

    <div class="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

      <div>
        <h1 class="text-4xl font-bold">500+</h1>
        <p>Tickets</p>
      </div>

      <div>
        <h1 class="text-4xl font-bold">50+</h1>
        <p>Employees</p>
      </div>

      <div>
        <h1 class="text-4xl font-bold">10+</h1>
        <p>IT Staff</p>
      </div>

      <div>
        <h1 class="text-4xl font-bold">99%</h1>
        <p>Resolved</p>
      </div>

    </div>

  </section>
</template>
