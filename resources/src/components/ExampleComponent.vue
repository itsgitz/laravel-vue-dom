<template>
    <div>
        <p>Hello, {{ name }}!</p>
        <button @click="count++">Clicked {{ count }} times</button>
    </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
defineProps({ name: String });
const count = ref(0);
</script>
