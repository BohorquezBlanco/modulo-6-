<script setup>
import { ref } from 'vue';
import api from '@/services/api';

const emit = defineEmits(['onSave']);

const nombre = ref('');
const descripcion = ref('');
const loading = ref(false);

const errors = ref({
    nombre: '',
    descripcion: ''
});

const errorGeneral = ref('');

// ==========================
// VALIDACIONES
// ==========================
const validate = () => {

    let isValid = true;

    errors.value.nombre = '';
    errors.value.descripcion = '';

    if (!nombre.value) {
        errors.value.nombre = 'El nombre es obligatorio';
        isValid = false;
    }

    if (!descripcion.value) {
        errors.value.descripcion = 'La descripción es obligatoria';
        isValid = false;
    }

    return isValid;
};

// ==========================
// GUARDAR DIPLOMADO
// ==========================
const save = async () => {

    errorGeneral.value = '';

    if (!validate()) return;

    try {
        loading.value = true;

        const res = await api.post('/diplomados', {
            nombre: nombre.value,
            descripcion: descripcion.value
        });

        emit('onSave', res.data);

        // limpiar formulario
        nombre.value = '';
        descripcion.value = '';

    } catch (error) {
        errorGeneral.value = 'Error al guardar el diplomado';
    } finally {
        loading.value = false;
    }
};
</script>

<template>

<form @submit.prevent="save">

    <label class="form-label">Nombre del Diplomado</label>
    <input v-model="nombre" type="text" class="form-control">
    <span v-if="errors.nombre" class="error">
        {{ errors.nombre }}
    </span>

    <label class="form-label">Descripción</label>
    <input v-model="descripcion" type="text" class="form-control">
    <span v-if="errors.descripcion" class="error">
        {{ errors.descripcion }}
    </span>

    <div class="actions">
        <button type="submit" class="btn btn-primary btn-sm">
            Guardar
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
</style>