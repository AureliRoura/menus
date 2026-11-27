<template>
  <v-row class="fill-height">
    <v-col>
      <v-card class="fill-height">
        <v-card-title class="bg-blue">
          <v-btn icon class="float-right mr-3" v-bind="login">
            <v-icon v-if="loggedIn" color="green">mdi-account-check</v-icon>
            <v-icon v-else>mdi-account </v-icon>
          </v-btn>
          <v-spacer></v-spacer>
          <span class="float-right mr-3 mt-2">{{ account }} </span>
          <v-menu>
            <template v-slot:activator="{ props }">
              <v-btn icon="mdi-dots-vertical" v-bind="props"></v-btn>
            </template>
            <v-list>
              <div v-for="(item, i) in items" :key="i" @click="selectItem(i)">
                <router-link :to="item.link" v-if="(!('loggedIn' in item) || item.loggedIn === loggedIn) && (!item.admin || account === 'admin')" >
                  <v-list-item :active="item.selected">
                    <v-list-item-title>{{ item.title }}</v-list-item-title>
                  </v-list-item>
                </router-link>
              </div>
            </v-list>
          </v-menu>
          <span class="ml-3  text-h5">{{ $route.name }}</span>
        </v-card-title>
        <v-card-text class="fill-height">
          <router-view></router-view>
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup>

import { ref, computed, onMounted } from 'vue'
import { useUserStore } from '@/stores/userStore';

let userStore = null;
let items = ref([]);
const loggedIn = computed(() => userStore ? userStore.loggedIn : false);
const account = computed(() => userStore ? userStore.account : '');

const login = {
  to: '/logout',
  icon: 'mdi-account',
}

onMounted(() => {
  userStore = useUserStore();
  items.value = [
    { title: 'Home', link: '/', selected: false },
    { title: 'Menús', link: '/menuweeklist', selected: false, loggedIn: true },
    { title: 'Ingredients', link: '/editingredients', selected: false, loggedIn: true },
    { title: 'Receptes', link: '/editrecipes', selected: false, loggedIn: true },
    { title: 'Llista de la Compra', link: '/recipeIngredients', selected: false, loggedIn: true },
    { title: 'Carrega des de JSON', link: '/uploadmenu', selected: false, loggedIn: true },
    { title: 'Adminstració de Components', link: '/admindata', selected: false, loggedIn: true, admin: true },
    { title: 'Canvi de Password', link: '/changepassword', selected: false, loggedIn: true },
    { title: 'Activa MFA', link: '/register/' + userStore.account, selected: false, loggedIn: true },
    { title: 'About', link: '/about', selected: false },
    { title: 'Login', link: '/login', selected: false, loggedIn: false },
    { title: 'Logout', link: '/logout', selected: false, loggedIn: true },
  ];
});

const selectItem = (index) => {
  items.value.forEach((item, i) => {
    item.selected = i === index
  })
}

</script>