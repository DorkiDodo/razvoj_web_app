<template>
    <q-page padding>
        <h1>{{ poruka }}</h1>
        <p v-html="tijelo"></p>
        <p v-html="htmlText"></p>
        <p v-text="htmlText"></p>

    <p v-for="item in days" :key="item">
        <button v-if="item=='Ponedjeljak'">
            {{ item }}*
        </button>
        <button v-else-if="item=='Srijeda'">
            {{ item }}**
        </button>
    </p>

    <q-input color="purple-12" v-model="text1" label="Unesite tekst"></q-input>

    <a :href="link.url" :target="link.target"> {{ link.text }}</a>
    </q-page>
</template>

<script setup>
    const poruka="Testna poruka sa TestPage.vue"
    const tijelo="Text na stranica"
    const htmlText="<p>HTML sadržaj</p>"

    const days=['Ponedjeljak', 'Utorak', 'Srijeda', 'Četvrtak', 'Petak']

    const link={
        url:"http://www.google.com"
        , target:"_blank",
        text:"Google"
    }
</script>