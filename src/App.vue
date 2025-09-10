<script setup>
import { ref, computed } from 'vue';
import { useFetch } from '../composables/useFetch';

const baseUrl = 'https://jsonplaceholder.typicode.com/todos/'
const id = ref(1)
const url = computed(() => baseUrl + id.value)

const { data, error } = useFetch(url)


const retry = () => {
  id.value = ''
  id.value = '4'
}

</script>

<template>
  load post id:
  <button v-for="i in 5" @click="id = `${i}`">{{ i }}</button>

  <div v-if="error">
    <p>Oops! Error encountered:{{ error.message }}</p>
    <button @click="retry">Retry</button>
  </div>
  <div v-else-if="data">Data Loaded:
    <pre>{{ data }}</pre>
  </div>
  <div v-else>Loading......</div>
</template>

<style scoped></style>