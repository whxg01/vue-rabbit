<script setup>
import { useRouter, useRoute } from 'vue-router';
import parentSlot from './components/parentSlot.vue';

const router = useRouter()
router.push('./login/user/user')
console.log(useRoute().fullPath)
</script>

<template>
  <parentSlot />
  <div>
    <el-icon :size="20">
      <Edit />
    </el-icon>
    <el-icon :size="20">
      <search />
    </el-icon>
    <el-icon :size="20" style="color: red;">
      <share />
    </el-icon>
  </div>
  <RouterLink to="/">首页</RouterLink>
  <RouterLink to="/login/user/user">登录页</RouterLink>
  <!-- //路由出口 -->
  <nav>
    <RouterView></RouterView>
  </nav>
</template>

<style scoped></style>