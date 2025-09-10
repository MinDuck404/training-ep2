<script setup>
const lastEvent = ref('')

const onCountChanged = (newCount) => {
  lastEvent.value = `Count changed to: ${newCount}`
}
</script>

<template>
  <div>
    <h1>Demo: Component Types in Nuxt.js</h1>
    <p>Demonstration of Regular, Client-Only, and Server-Only components</p>
    
    <!-- Regular Component Demo -->
    <div>
      <h2>Regular Component</h2>
      <p>Renders on server + hydrates on client</p>
      <RegularComponent 
        :initial-count="5" 
        title="Counter Demo"
        @count-changed="onCountChanged"
      />
      <p>Last event: {{ lastEvent }}</p>
    </div>

    <!-- Client-Only Component Demo -->
    <div>
      <h2>Client-Only Component</h2>
      <p>Only renders in browser (access to DOM/APIs)</p>
      <ClientOnly>
        <ClientOnlyComponent />
        <template #fallback>
          <div>Loading browser-specific content...</div>
        </template>
      </ClientOnly>
    </div>

    <!-- Server-Only Component Demo -->
    <div>
      <h2>Server-Only Component</h2>
      <p>Only renders on server (SEO, analytics)</p>
      <ServerOnlyComponent />
    </div>

    <div>
      <hr>
      <NuxtLink to="/">Back to Home</NuxtLink> |
      <NuxtLink to="/13-example">Lesson 13 Examples</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
div {
  margin: 20px 0;
}

h1 {
  color: #2563eb;
}

h2 {
  color: #059669;
  border-bottom: 1px solid #e5e7eb;
  padding-bottom: 5px;
}

p {
  margin: 10px 0;
}

hr {
  margin: 40px 0;
}

a {
  color: #2563eb;
  text-decoration: none;
  margin: 0 5px;
}

a:hover {
  text-decoration: underline;
}
</style>
