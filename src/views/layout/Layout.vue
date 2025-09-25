<template>
    <div class="layout">
        <el-container>
            <el-header>
                
            </el-header>
            <el-container>
                <el-aside width="200px"></el-aside>
                <el-main>
                    <router-view></router-view>
                </el-main>
            </el-container>
        </el-container>
    </div>
</template>
<script setup>
</script>
<style scoped lang="scss">
.layout{
    width: 100%;
    height: 100%;
}
</style>