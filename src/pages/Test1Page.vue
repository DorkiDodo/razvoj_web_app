<template>
  <q-page padding>
    <!-- content -->
    <div class="q-pa-md q-gutter-sm">
      <q-btn push color="white" text-color="primary" label="Unread Mails">
        <q-badge color="orange" v-model="unread" floating>{{ unread }}</q-badge>
      </q-btn>

      <q-btn dense color="purple" round icon="email" class="q-ml-md">
        <q-badge color="red" v-model="open" floating>{{ open }}</q-badge>
      </q-btn>
    </div>
  <div class="q-pa-md row items-start q-gutter-md">
    <q-card class="my-card bg-secondary text-white" v-for="item in msg" :key="item.title">
      <q-card-section>
        <div class="text-h6">{{ item.title }}</div>
        <div class="text-subtitle2">{{ item.author }}</div>
      </q-card-section>

      <q-card-section>
        {{ item.content }}
      </q-card-section>

      <q-separator dark />

      <q-card-actions>
        <q-btn flat @click="openMsg()">Open</q-btn>
        <q-btn flat @click="deleteMsg()">Delete</q-btn>
      </q-card-actions>
    </q-card>
  </div>
  <div class="q-pa-md row items-start"> 
    <q-input v-model="title" label="Title" class="q-mb-md" />
    <q-input v-model="author" label="Author" class="q-mb-md" />
    <q-input v-model="text" type="textarea" label="Message Text" class="q-mb-md" />
    <q-btn color="primary" label="Save Message" @click="saveMsg()" />
  </div>
  </q-page>
</template>

<script setup>
  import { ref } from 'vue'

  //const title='Changing planet'
  //const author='John Smith'
  //const lorem=`Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
  //Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
  //Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
  //Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`

  const msg = [
    {title: 'Changing planet', author: 'John Smith', content: 'lorem'},
    {title: 'The new era', author: 'Mary Jane', content: 'lorem'},
    {title: 'Future tech', author: 'Alan Turing', content: 'lorem'},
  ]

  let open=ref(4)
  let unread=ref(22)

  let title=ref('Changing planet')
  let author=ref('John Smith')
  let text=ref('')

  function openMsg() {
    open.value -= 1
    console.log('Open message'+open.value)
  }

  function deleteMsg() {
    unread.value -= 1
    console.log('Delete message'+unread.value)
  }

  function saveMsg() {
    console.log('Save message: '+title.value+', author: '+author.value+', text: '+text.value)
  }


</script>

<style> 
.my-card {
  max-width: 400px;
  margin: 0 auto;
}
</style>
