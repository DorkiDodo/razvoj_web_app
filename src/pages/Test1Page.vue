<template>
  <q-page class="q-pa-md" style="max-width: 600px; margin: 0 auto">
    <div class="text-h5 q-mb-md">Popis knjiga</div>

    <q-list bordered padding>
      <template v-for="book in knjige" :key="book.id">
        <q-item>
          <!-- Avatar / thumbnail slike knjige -->
          <q-item-section top avatar>
            <q-avatar size="56px" color="grey-3">
              <img v-if="book.slikaUrl" :src="book.slikaUrl" />
            </q-avatar>
          </q-item-section>

          <!-- Glavni sadržaj -->
          <q-item-section>
            <q-item-label>{{ book.naslov }}</q-item-label>
            <q-item-label caption lines="2">{{ book.opis }}</q-item-label>
            <q-item-label caption>{{ book.autor }}</q-item-label>
          </q-item-section>

          <!-- Side informacije -->
          <q-item-section side top>
            <q-chip
              :color="book.status === 'slobodna' ? 'positive' : 'orange'"
              text-color="white"
              dense
            >
              {{ book.status }}
            </q-chip>
          </q-item-section>
        </q-item>

        <q-separator spaced inset="item" />
      </template>

      <div v-if="knjige.length === 0" class="q-pa-md text-grey">Nema unesenih knjiga.</div>
    </q-list>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const knjige = ref([])

onMounted(async () => {
  try {
    const { data } = await axios.get('http://localhost:3000/api/knjige')
    // svaka knjiga dobiva slikaUrl kako bi se mogla koristiti u avataru
    knjige.value = data.map((b) => ({
      ...b,
      slikaUrl: b.slika,
    }))
  } catch (err) {
    console.error('Greška pri dohvaćanju knjiga:', err)
  }
})
</script>

<style scoped>
.q-page {
  max-width: 600px;
  margin: 0 auto;
}
</style>
