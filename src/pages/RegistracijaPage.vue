<template>
  <q-page class="q-pa-md">
    <q-card class="q-pa-md" style="max-width: 600px; margin: 0 auto;">
      <q-card-section>
        <div class="text-h5 text-center">Registracija korisnika</div>
      </q-card-section>

      <q-separator />

      <q-card-section>
        <q-form @submit.prevent="registerUser" class="q-gutter-md">

          <q-input v-model="ime" label="Ime" outlined dense />
          <q-input v-model="prezime" label="Prezime" outlined dense />
          <q-input v-model="korisnickoIme" label="Korisničko ime" outlined dense />
          <q-input v-model="email" label="Email" outlined dense type="email" />
          <q-input v-model="lozinka" label="Lozinka" outlined dense type="password" />

          <div class="text-center q-mt-md">
            <q-btn label="Potvrdi" color="primary" type="submit" />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const ime = ref('')
const prezime = ref('')
const korisnickoIme = ref('')
const email = ref('')
const lozinka = ref('')

const registerUser = () => {
  const noviKorisnik = {
    ime: ime.value,
    prezime: prezime.value,
    korisnicko_ime: korisnickoIme.value,
    email: email.value,
    lozinka: lozinka.value
  }

  console.log('Registracija:', noviKorisnik)
  // kasnije: await api.post('/register', noviKorisnik)
}
</script>
