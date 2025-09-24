<template>
    <div class="common-layout" style="width: 100%;height: 100%;">
        <el-container>
            <el-aside width="200px">
                <router-view />
            </el-aside>
            <el-container>
                <el-header style="background-color: antiquewhite;">Header</el-header>
                <el-main>Main</el-main>
            </el-container>
        </el-container>
    </div>
</template>