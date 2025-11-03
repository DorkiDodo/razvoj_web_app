<template>
  <q-page class="q-pa-md">
    <q-card flat bordered>
      <q-card-section>
        <div class="text-h5">Popis knjiga</div>
      </q-card-section>

      <q-separator />

      <q-card-section>
        <q-table
          title="Knjige"
          :rows="rows"
          :columns="columns"
          row-key="id"
          :loading="loading"
          flat
          bordered
          virtual-scroll
          :rows-per-page-options="[5, 10, 20, 50]"
          :pagination="pagination"
          @request="onRequest"
        >
          <!-- Slika knjige -->
          <template v-slot:body-cell-slika="props">
            <q-td :props="props" style="text-align:center;">
              <q-img
                :src="props.row.slika"
                alt="Slika knjige"
                style="width: 70px; height: 90px; object-fit: cover; border-radius: 4px;"
              />
            </q-td>
          </template>

          <!-- Status -->
          <template v-slot:body-cell-status="props">
            <q-td :props="props" style="text-align:center;">
              <q-badge
                :color="props.row.status === 'slobodna' ? 'green' : 'red'"
                align="middle"
                class="q-pa-xs"
              >
                {{ props.row.status }}
              </q-badge>
            </q-td>
          </template>
        </q-table>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const loading = ref(false)
const rows = ref([])

const columns = [
  { name: 'id', label: 'ID', field: 'id', align: 'left', sortable: true },
  { name: 'naslov', label: 'Naslov', field: 'naslov', align: 'left', sortable: true },
  { name: 'autor', label: 'Autor', field: 'autor', align: 'left', sortable: true },
  { name: 'opis', label: 'Opis', field: 'opis', align: 'left' },
  { name: 'slika', label: 'Slika', field: 'slika', align: 'center' },
  { name: 'status', label: 'Status', field: 'status', align: 'center', sortable: true }
]

// Dummy data 
const PopisKnjiga = [
  {
    id: 1,
    naslov: 'Na Drini ćuprija',
    autor: 'Ivo Andrić',
    opis: 'Roman o mostu na Drini i ljudskim sudbinama oko njega.',
    slika: 'https://upload.wikimedia.org/wikipedia/en/7/7d/The_Bridge_on_the_Drina.jpg',
    status: 'slobodna'
  },
  {
    id: 2,
    naslov: 'Prokleta avlija',
    autor: 'Ivo Andrić',
    opis: 'Pripovetka o zatvoru i ljudskim karakterima unutar njega.',
    slika: 'https://upload.wikimedia.org/wikipedia/en/3/33/Prokleta_avlija.jpg',
    status: 'slobodna'
  },
  {
    id: 3,
    naslov: 'Travnička hronika',
    autor: 'Ivo Andrić',
    opis: 'Diplomatski roman o bosanskoj sredini tokom Osmanskog carstva.',
    slika: 'https://upload.wikimedia.org/wikipedia/en/9/91/The_Bosnian_Chronicle.jpg',
    status: 'slobodna'
  }
]

// Instead of calling API, just load dummy data
const fetchKnjige = async () => {
  loading.value = true
  await new Promise(resolve => setTimeout(resolve, 500)) // simulate loading delay
  rows.value = PopisKnjiga
  loading.value = false
}

onMounted(() => {
  fetchKnjige()
})
</script>

<style scoped>
.q-page {
  max-width: 1200px;
  margin: 0 auto;
}
</style>
