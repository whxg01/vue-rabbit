<template>
  <p>当前路由地址为:{{ route.fullPath }}</p>
  <input type="text" v-model="search">
</template>

<script setup>
import { computed, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
const route = useRoute()
const router = useRouter()
onMounted(() => {
  console.log('路由对象：', route)
  console.log('路由器实例：', router)
})
const search = computed({
  get() {
    return route.query.a ?? ''
  },
  set(home) {
    router.replace({ query: { home } })
  }
})
</script>