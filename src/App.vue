<template>

  <div class="container">


    <div class="nav_list wpx">
      <shouyedaohang class="header1" />
    </div>
    <div>
      <Breadcrumb />
    </div>
    <div>
      <RouterView />
    </div>
  </div>

</template>

<script lang="ts" setup>
import Breadcrumb from './components/breadcrumb.vue';
import HomeProduct from './components/HomeProduct.vue';
import shouyedaohang from './components/shouyedaohang.vue';
</script>

<style scoped>
.container {
  width: 80%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1em;
}

.nav_list {
  background-color: antiquewhite;
}

.wpx {

  padding: 0.5em 2em;
}
</style>
