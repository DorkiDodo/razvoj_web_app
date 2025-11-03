<template>
  <q-page class="q-pa-md">

    <q-card>
      <q-card-section>
        <div class="text-h5">Pretraživanje knjiga</div>
      </q-card-section>

      <q-separator />

      <!-- Polje za unos i checkbox-i -->
      <q-card-section>
        <div class="row q-col-gutter-md items-center">
          <div class="col-12 col-md-6">
            <q-input
              v-model="searchTerm"
              label="Unesite pojam za pretraživanje"
              outlined
              dense
            />
          </div>

          <div class="col-12 col-md-3">
            <q-checkbox
              v-model="searchByAuthor"
              label="Po autoru"
              color="primary"
            />
            <q-checkbox
              v-model="searchByTitle"
              label="Po naslovu"
              color="primary"
            />
          </div>

          <div class="col-12 col-md-3">
            <q-btn
              label="Traži"
              color="primary"
              icon="search"
              @click="searchBooks"
            />
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <!-- Tablica s rezultatima -->
      <q-card-section>
        <q-table
          title="Rezultati pretraživanja"
          :rows="filteredBooks"
          :columns="columns"
          row-key="id"
          flat
          bordered
          :pagination="{ rowsPerPage: 5 }"
        >
          <template v-slot:body-cell-status="props">
            <q-td :props="props">
              <q-badge
                :color="props.row.status === 'slobodna' ? 'green' : 'red'"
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
import { ref } from 'vue'

/* --- Reaktivne varijable --- */
const searchTerm = ref('')
const searchByAuthor = ref(false)
const searchByTitle = ref(false)

/* --- Dummy podaci (privremeno) --- */
const books = ref([
  { id: 1, naslov: 'Na Drini ćuprija', autor: 'Ivo Andrić', status: 'slobodna' },
  { id: 2, naslov: 'Prokleta avlija', autor: 'Ivo Andrić', status: 'zauzeta' },
  { id: 3, naslov: 'Travnička hronika', autor: 'Ivo Andrić', status: 'slobodna' },
  { id: 4, naslov: 'Derviš i smrt', autor: 'Meša Selimović', status: 'zauzeta' },
  { id: 5, naslov: 'Tvrđava', autor: 'Meša Selimović', status: 'slobodna' }
])

/* --- Kolone tablice --- */
const columns = [
  { name: 'id', label: 'ID', field: 'id', align: 'left' },
  { name: 'naslov', label: 'Naslov', field: 'naslov', align: 'left' },
  { name: 'autor', label: 'Autor', field: 'autor', align: 'left' },
  { name: 'status', label: 'Status', field: 'status', align: 'center' }
]

/* --- Rezultati pretraživanja --- */
const filteredBooks = ref([])

/* --- Funkcija za pretragu --- */
const searchBooks = () => {
  const term = searchTerm.value.trim().toLowerCase()

  if (!term) {
    filteredBooks.value = []
    return
  }

  filteredBooks.value = books.value.filter(book => {
    if (searchByAuthor.value && searchByTitle.value) {
      return (
        book.autor.toLowerCase().includes(term) ||
        book.naslov.toLowerCase().includes(term)
      )
    } else if (searchByAuthor.value) {
      return book.autor.toLowerCase().includes(term)
    } else if (searchByTitle.value) {
      return book.naslov.toLowerCase().includes(term)
    }
    // Ako ništa nije označeno, ne vraćamo rezultate
    return false
  })
}
</script>

<style scoped>
.q-page {
  max-width: 1000px;
  margin: 0 auto;
}
</style>
