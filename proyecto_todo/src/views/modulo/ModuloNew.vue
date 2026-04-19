<script setup>
import { ref } from 'vue';
import api from '@/services/api';

const emit = defineEmits(['onSave']);

const props = defineProps({
    diplomadoId: {
        type: Number,
        required: true
    }
});

const nombre = ref('');
const loading = ref(false);
const errorGeneral = ref('');

const save = async () => {

    if (!nombre.value) {
        errorGeneral.value = 'El nombre del módulo es obligatorio';
        return;
    }

    try {
        loading.value = true;
        errorGeneral.value = '';

        const res = await api.post('/modulos', {
            nombre: nombre.value,
            diplomadoId: props.diplomadoId
        });

        emit('onSave', res.data);

        // limpiar formulario
        nombre.value = '';

    } catch (error) {
        console.error(error);
        errorGeneral.value = 'Error al guardar módulo';
    } finally {
        loading.value = false;
    }
};
</script>

<template>

<form @submit.prevent="save">

    <label class="form-label">Nombre del Módulo</label>
    <input 
        v-model="nombre" 
        type="text" 
        class="form-control" 
        placeholder="Ej: Vue 3, Backend, etc."
        required
    >

    <div class="actions">
        <button 
            type="submit" 
            class="btn btn-primary btn-sm"
            :disabled="loading"
        >
            {{ loading ? 'Guardando...' : 'Guardar' }}
        </button>
    </div>

    <p v-if="errorGeneral" class="error">
        {{ errorGeneral }}
    </p>

</form>

</template>

<style scoped>
.actions {
    margin: 20px 0;
}
.error {
    color: red;
}
</style>