<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar class="bg-secondary text-white q-my-md shadow-2">
        <q-btn flat round dense icon="menu" class="q-mr-sm" @click="toggleLeftDrawer" />

        <q-space />

        <q-btn-toggle
          v-model="model"
          flat stretch
          toggle-color="yellow"
          :options="options"
        />
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item-label header> Essential Links </q-item-label>

        <EssentialLink v-for="link in linksList" :key="link.title" v-bind="link" />
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import EssentialLink from 'components/EssentialLink.vue'

const model = ref('one')
const options = [
  { label: 'One', value: 'one' },
  { label: 'Two', value: 'two' },
  { label: 'Three', value: 'three' }
]

const leftDrawerOpen = ref(false)
const toggleLeftDrawer = () => {
  leftDrawerOpen.value = !leftDrawerOpen.value
}

const linksList = [
  {
    title: 'Pretraživanje',
    caption: 'Pretraži knjige',
    icon: 'search',
    link: '#/search'   // hash mode
  },
  {
    title: 'Login',
    caption: 'Prijava korisnika',
    icon: 'login',
    link: '#/login'
  },
  {
    title: 'Registracija',
    caption: 'Novi korisnik',
    icon: 'person_add',
    link: '#/register'
  },
  {
    title: 'Github account',
    caption: 'Razvoj web app',
    icon: "code",
    link: 'https://github.com/DorkiDodo/razvoj_web_app/tree/main'
  },
  {
    title: 'Lokacija',
    caption: '',
    icon: 'map',
    link: '#/lokacija'
  },
  {
    title: 'Popis knjiga',
    caption: 'Sve knjige',
    icon: 'menu_book',
    link: '#/sveKnjige'
  },
  {
    title: 'Nove knjige',
    caption: 'Dodaj novu knjigu',
    icon: 'library_add',
    link: '#/NoveKnjige'
  },
  {
    title: 'Test Page',
    caption: 'Test komponenta',
    icon: 'science',
    link: '#/TestPage'
  },
  {
    title: 'Test Page 2',
    caption: 'Test komponenta 2',
    icon: 'science',
    link: '#/Test1Page'
  }
  
]




</script>
