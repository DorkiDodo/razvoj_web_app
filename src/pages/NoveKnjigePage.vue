<template>
    <q-page class="q-pa-lg">
        <!-- Header -->
        <div class="row items-center q-mb-md">
            <div class="col">
                <div class="text-h5">Nove knjige</div>
                <div class="text-subtitle2 text-grey">Pregled i upravljanje novim izdanjima</div>
            </div>

            <div class="col-auto row items-center q-gutter-sm">
                <q-input outlined dense debounce="300" v-model="filters.q" placeholder="Pretraži naslov ili autora" class="shadow-1" clearable>
                    <template v-slot:append>
                        <q-icon name="search" />
                    </template>
                </q-input>

                <q-select outlined dense v-model="filters.sort" :options="sortOptions" class="min-w-150" />
                <q-btn color="primary" label="Dodaj knjigu" icon="add" @click="addBook" />
            </div>
        </div>

        <!-- Filters / chips -->
        <div class="row q-mb-md">
            <div class="col">
                <q-chip v-for="cat in categories" :key="cat" class="q-mr-sm" outline @click="toggleCategory(cat)" :color="filters.categories.includes(cat) ? 'primary' : ''">
                    {{ cat }}
                </q-chip>
            </div>
        </div>

        <!-- Grid of book cards -->
        <div class="row q-col-gutter-md">
            <div
                v-for="book in filteredBooks"
                :key="book.id"
                class="col-12 col-sm-6 col-md-4 col-lg-3"
            >
                <q-card clickable bordered class="hoverable" @click="openBook(book)">
                    <q-img :src="book.cover" ratio="3/4" class="cover-placeholder" />
                    <q-card-section>
                        <div class="text-subtitle1">{{ book.title }}</div>
                        <div class="text-caption text-grey">{{ book.author }}</div>
                        <div class="q-mt-sm text-body2">{{ book.excerpt }}</div>
                    </q-card-section>

                    <q-separator />

                    <q-card-actions align="between">
                        <div class="text-caption">{{ book.published }}</div>
                        <div>
                            <q-btn flat dense icon="visibility" @click.stop="openBook(book)" />
                            <q-btn flat dense icon="edit" @click.stop="editBook(book)" />
                            <q-btn flat dense icon="delete" color="negative" @click.stop="removeBook(book)" />
                        </div>
                    </q-card-actions>
                </q-card>
            </div>

            <div v-if="filteredBooks.length === 0" class="col-12">
                <q-banner class="bg-grey-2 text-grey-9">Nema knjiga koje odgovaraju kriterijima pretrage.</q-banner>
            </div>
        </div>
    </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'

const filters = ref({
    q: '',
    sort: 'newest',
    categories: []
})

const sortOptions = [
    { label: 'Najnovije', value: 'newest' },
    { label: 'Najstarije', value: 'oldest' },
    { label: 'Naziv A→Z', value: 'title_asc' }
]

const categories = ['Roman', 'Stručna', 'Biografija', 'Dječje', 'Fantastika']

const books = ref([
    {
        id: 1,
        title: 'Tiha plovidba',
        author: 'Ivo Ivić',
        excerpt: 'Kratki opis knjige koji pokazuje kako će izgledati kartica.',
        published: '2025',
        categories: ['Roman'],
        cover: 'https://picsum.photos/seed/book1/400/600'
    },
    {
        id: 2,
        title: 'Uvod u Vue 3',
        author: 'Ana Novak',
        excerpt: 'Praktični vodič za moderne web aplikacije.',
        published: '2024',
        categories: ['Stručna'],
        cover: 'https://picsum.photos/seed/book2/400/600'
    },
    // dodajte više primjera po potrebi
])

const filteredBooks = computed(() => {
    let list = books.value.slice()

    // text search
    const q = filters.value.q.trim().toLowerCase()
    if (q) {
        list = list.filter(b =>
            (b.title + ' ' + b.author + ' ' + (b.excerpt || '')).toLowerCase().includes(q)
        )
    }

    // categories filter
    if (filters.value.categories.length) {
        list = list.filter(b => b.categories.some(c => filters.value.categories.includes(c)))
    }

    // sorting
    switch (filters.value.sort) {
        case 'oldest':
            list.sort((a, b) => (a.published || '').localeCompare(b.published || ''))
            break
        case 'title_asc':
            list.sort((a, b) => a.title.localeCompare(b.title))
            break
        default:
            // newest
            list.sort((a, b) => (b.published || '').localeCompare(a.published || ''))
    }

    return list
})

function toggleCategory(cat) {
    const idx = filters.value.categories.indexOf(cat)
    if (idx === -1) filters.value.categories.push(cat)
    else filters.value.categories.splice(idx, 1)
}

function addBook() {
    console.log('Dodaj knjigu')
}

function openBook(book) {
    console.log('Otvori', book)
}

function editBook(book) {
    console.log('Uredi', book)
}

function removeBook(book) {
    // potvrdite i uklonite
    const idx = books.value.findIndex(b => b.id === book.id)
    if (idx !== -1) books.value.splice(idx, 1)
}
</script>

<style scoped>
.cover-placeholder {
    object-fit: cover;
    min-height: 240px;
}
.min-w-150 {
    min-width: 150px;
}
</style>