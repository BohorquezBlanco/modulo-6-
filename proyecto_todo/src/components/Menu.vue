<script setup>
    import {isLogin} from '@/services/authService';
    import appMemory from '@/services/appMemory';

    const logout = () => {
        localStorage.clear();
        window.location.href = '/';
    };
</script>

<template>
    <nav class="navbar navbar-expand-lg bg-body-tertiary" >
        <div class="container-fluid">
            <router-link to="/" class="navbar-brand">SISTEMA_SAMUS</router-link>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                    aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0">

                    <li class="nav-item">
                        <router-link to="/diplomados" class="nav-link">Diplomados</router-link>
                    </li>

                </ul>

              <div>
                <div class="nav-item" v-if="isLogin()">
                  {{appMemory.get('userName')}}
                  <router-link to="/" class="nav-link" @click="logout()">Cerrar sesión</router-link>
                </div>
                <div class="nav-item" v-else>
                  <router-link to="/login" class="nav-link" >Iniciar sesión</router-link>
                </div>
              </div>

            </div>


        </div>
    </nav>
</template>