<template>
  <q-page class="q-pa-md">
    <q-card class="q-pa-md" style="max-width: 500px; margin: 0 auto;">
      <q-card-section>
        <div class="text-h5 text-center">Prijava korisnika</div>
      </q-card-section>

      <q-separator />

      <q-card-section>
        <q-form @submit.prevent="loginUser" class="q-gutter-md">
          <q-input
            v-model="korisnickoIme"
            label="Korisničko ime"
            outlined
            dense
            autocomplete="username"
          />
          <q-input
            v-model="lozinka"
            label="Lozinka"
            outlined
            dense
            type="password"
            autocomplete="current-password"
          />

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

const korisnickoIme = ref('')
const lozinka = ref('')

const loginUser = () => {
  const korisnik = {
    korisnicko_ime: korisnickoIme.value,
    lozinka: lozinka.value
  }

  console.log('Login:', korisnik)
}
</script>
