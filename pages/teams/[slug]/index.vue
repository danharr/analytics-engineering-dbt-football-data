<template>
  <TeamDashboard :team="team" />
</template>

<script setup>
import { useRoute } from 'vue-router'
import { teamBySlug } from '~/composables/teamPages'
import TeamDashboard from '~/components/TeamDashboard.vue'

const route = useRoute()
const team = teamBySlug(route.params.slug)

if (!team) {
  throw createError({ statusCode: 404, statusMessage: 'Team not found', fatal: true })
}

const description = `${team.name}'s Premier League record since 1992: biggest wins, heaviest defeats, most red cards, biggest home attendances, all-time standing and manager history.`

useHead({
  title: `${team.name} Premier League All-Time Record & Stats`,
  meta: [
    { name: 'description', content: description },
    { property: 'og:title', content: `${team.name} Premier League All-Time Record & Stats` },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: `https://footballstartedin1992.com/teams/${team.slug}/` }
  ]
})
</script>
