<template>
  <q-page class="q-pa-lg">
    <div class="text-h5 q-mb-md">Unos novih knjiga</div>

    <!-- Forma za unos knjige -->
    <q-form @submit.prevent="spremiKnjigu" @reset.prevent="odustani" class="q-gutter-md">
      <q-input v-model="novaKnjiga.naslov" label="Naslov" outlined dense required />
      <q-input v-model="novaKnjiga.autor" label="Autor" outlined dense required />
      <q-input v-model="novaKnjiga.opis" label="Opis" type="textarea" outlined dense autogrow />

      <q-file
        v-model="novaKnjiga.slika"
        label="Odaberi sliku"
        outlined
        dense
        accept="image/*"
        clearable
        use-chips
        :multiple="false"
      >
        <template v-slot:prepend>
          <q-icon name="image" />
        </template>
      </q-file>

      <q-select
        v-model="novaKnjiga.status"
        :options="statusOpcije"
        label="Status knjige"
        outlined
        dense
        emit-value
        map-options
      />

      <!-- Gumbi -->
      <div class="row q-gutter-sm q-mt-md">
        <q-btn type="submit" label="Spremi" color="primary" icon="save" />
        <q-btn type="reset" label="Odustani" color="negative" flat icon="close" />
      </div>
    </q-form>

    <!-- Prikaz spremljenih knjiga -->
    <div class="q-mt-xl">
      <div class="text-h6 q-mb-md">Popis unesenih knjiga</div>

      <div class="row q-col-gutter-md">
        <div v-for="book in knjige" :key="book.id" class="col-12 col-sm-6 col-md-4 col-lg-3">
          <q-card bordered>
            <q-img
              v-if="book.slikaUrl"
              :src="book.slikaUrl"
              ratio="3/4"
              style="width: 100%; object-fit: cover"
            />
            <q-card-section>
              <div class="text-subtitle1">{{ book.naslov }}</div>
              <div class="text-caption text-grey">{{ book.autor }}</div>
              <div class="q-mt-sm text-body2">{{ book.opis }}</div>
              <div class="q-mt-sm">
                <q-chip
                  :color="book.status === 'slobodna' ? 'positive' : 'orange'"
                  text-color="white"
                  dense
                >
                  {{ book.status }}
                </q-chip>
              </div>
            </q-card-section>
            <q-card-actions align="right">
              <q-btn flat dense icon="delete" color="negative" @click.stop="obrisiKnjigu(book)" />
            </q-card-actions>
          </q-card>
        </div>

        <div v-if="knjige.length === 0" class="col-12">
          <q-banner class="bg-grey-2 text-grey-9"> Nema unesenih knjiga. </q-banner>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const knjige = ref([])

const novaKnjiga = ref({
  naslov: '',
  autor: '',
  opis: '',
  slika: null,
  slikaUrl: '',
  status: 'slobodna',
})

const statusOpcije = [
  { label: 'Slobodna', value: 'slobodna' },
  { label: 'Zauzeta', value: 'zauzeta' },
]

// Dohvaćanje knjiga prilikom mountanja stranice
onMounted(async () => {
  try {
    const { data } = await axios.get('http://localhost:3000/api/knjige')
    knjige.value = data.map((b) => ({
      ...b,
      slikaUrl: b.slika,
    }))
  } catch (err) {
    console.error('Greška pri dohvaćanju knjiga:', err)
  }
})

// Spremanje nove knjige
async function spremiKnjigu() {
  if (!novaKnjiga.value.naslov || !novaKnjiga.value.autor) {
    alert('Naslov i autor su obavezni!')
    return
  }

  let slikaBase64 = ''
  if (novaKnjiga.value.slika) {
    slikaBase64 = await new Promise((resolve) => {
      const reader = new FileReader()
      reader.onload = (e) => resolve(e.target.result)
      reader.readAsDataURL(novaKnjiga.value.slika)
    })
  }

  try {
    const res = await axios.post('http://localhost:3000/api/knjige', {
      naslov: novaKnjiga.value.naslov,
      autor: novaKnjiga.value.autor,
      opis: novaKnjiga.value.opis,
      status: novaKnjiga.value.status,
      slika: slikaBase64,
    })

    knjige.value.push({ ...res.data, slikaUrl: res.data.slikaUrl })
    odustani()
  } catch (error) {
    console.error('Greška pri spremanju knjige:', error)
  }
}

// Brisanje knjige
async function obrisiKnjigu(book) {
  try {
    if (!confirm(`Želite li obrisati knjigu "${book.naslov}"?`)) return
    await axios.delete(`http://localhost:3000/api/knjige/${book.id}`)
    knjige.value = knjige.value.filter((k) => k.id !== book.id)
  } catch (error) {
    console.error('Greška pri brisanju knjige:', error)
  }
}

// Resetiranje forme
function odustani() {
  novaKnjiga.value = {
    naslov: '',
    autor: '',
    opis: '',
    slika: null,
    slikaUrl: '',
    status: 'slobodna',
  }
}
</script>

<style scoped>
.q-page {
  max-width: 900px;
  margin: 0 auto;
}
</style>
