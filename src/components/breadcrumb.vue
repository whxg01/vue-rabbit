<template>
    <!-- 面包屑导航 -->
    <el-breadcrumb :separator-icon="ArrowRight" class="bread">
        <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>{{ $route.name }}</el-breadcrumb-item>
    </el-breadcrumb>

</template>

<script setup lang="ts">
import { ArrowRight } from '@element-plus/icons-vue'
</script>