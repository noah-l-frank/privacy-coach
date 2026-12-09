<template>
  <main class="home-page">
    <section class="hero-card">
      <div class="glow glow-blue"></div>
      <div class="glow glow-green"></div>

      <div class="content">
        <p class="eyebrow">Privacy Coach</p>

        <h1>Understand your browser privacy setup.</h1>

        <p class="subtitle">
          Privacy Coach checks basic browser signals locally and turns them into clear, personalized
          recommendations.
        </p>

        <button type="button" @click="startScan">Start scan</button>

        <p class="note">
          No account needed. No upload. Progress stays only in this browser tab.
        </p>

        <div class="info-grid">
          <article v-for="step in scanSteps" :key="step.title">
            <h2>{{ step.title }}</h2>
            <p>{{ step.description }}</p>
          </article>
        </div>

        <details class="how-it-works">
          <summary>How it works</summary>
          <ol>
            <li v-for="step in scanSteps" :key="step.title">
              <strong>{{ step.title }}</strong>
              <p>{{ step.description }}</p>
            </li>
          </ol>
        </details>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useScanStore } from '@/stores/scanStore'

const scanSteps = [
  {
    title: 'Scan',
    description: 'Checks browser privacy signals locally and asks about habits like ad blocker usage.',
  },
  {
    title: 'Answer',
    description: 'Asks a few follow-up questions to understand your privacy preferences.',
  },
  {
    title: 'Improve',
    description: 'Shows practical recommendations based on your setup and answers.',
  },
]

const router = useRouter()
const scanStore = useScanStore()

async function startScan() {
  await scanStore.runScan({ resetAnswers: true })
  router.push({ name: 'questions' })
}
</script>

<style scoped>
.home-page {
  box-sizing: border-box;
  min-height: calc(100dvh - 16px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: #f7f7f5;
}

.hero-card {
  position: relative;
  width: 100%;
  max-width: 1120px;
  overflow: hidden;
  border-radius: 32px;
  padding: 64px;
  color: white;
  background: linear-gradient(135deg, #0f172a, #1e293b);
  box-shadow: 0 32px 80px rgba(15, 23, 42, 0.28);
}

.content {
  position: relative;
}

.glow {
  position: absolute;
  width: 320px;
  height: 320px;
  border-radius: 999px;
  filter: blur(72px);
  opacity: 0.32;
}

.glow-blue {
  right: -110px;
  top: -120px;
  background: #22d3ee;
}

.glow-green {
  left: -120px;
  bottom: -140px;
  background: #22c55e;
}

.eyebrow {
  margin: 0 0 14px;
  font-size: 18px;
  color: rgba(255, 255, 255, 0.65);
}

h1 {
  max-width: 760px;
  margin: 0;
  font-size: 56px;
  line-height: 1.05;
  font-weight: 700;
}

.subtitle {
  font-size: 20px;
  max-width: 600px;
  margin: 24px 0 0;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.75);
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  margin-top: 56px;
}

article {
  padding: 22px;
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.07);
  transition:
    transform 0.2s ease,
    border-color 0.2s ease;
}

article:hover {
  transform: translateY(-4px);
  border-color: rgba(255, 255, 255, 0.25);
}

h2 {
  margin: 0 0 8px;
  font-size: 22px;
}

article p {
  margin: 0;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.68);
}

button {
  margin-top: 56px;
  padding: 16px 28px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, #22d3ee, #4ade80);
  color: #0f172a;
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 10px 30px rgba(34, 211, 238, 0.25);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

button:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 40px rgba(34, 211, 238, 0.35);
}

.note {
  margin: 18px 0 0;
  font-size: 15px;
  color: rgba(255, 255, 255, 0.55);
}

.how-it-works {
  display: none;
}

@media (max-width: 720px) {
  .home-page {
    align-items: flex-start;
    padding: 8px;
  }

  .hero-card {
    box-sizing: border-box;
    border-radius: 24px;
    padding: 24px clamp(16px, 5vw, 28px);
  }

  .glow {
    width: 220px;
    height: 220px;
  }

  .eyebrow {
    font-size: 16px;
  }

  h1 {
    font-size: clamp(2rem, 9.5vw, 2.75rem);
    line-height: 1.08;
  }

  .subtitle {
    margin-top: 16px;
    font-size: 1rem;
  }

  .info-grid {
    display: none;
  }

  .how-it-works {
    display: block;
    margin-top: 24px;
    border: 1px solid rgba(255, 255, 255, 0.18);
    border-radius: 14px;
    background: rgba(255, 255, 255, 0.07);
  }

  .how-it-works summary {
    box-sizing: border-box;
    min-height: 48px;
    padding: 14px 16px;
    font-weight: 700;
    cursor: pointer;
  }

  .how-it-works summary:focus-visible {
    outline: 2px solid #67e8f9;
    outline-offset: 3px;
  }

  .how-it-works ol {
    display: grid;
    gap: 12px;
    margin: 0;
    padding: 0 16px 16px 36px;
  }

  .how-it-works p {
    margin: 4px 0 0;
    line-height: 1.45;
    color: rgba(255, 255, 255, 0.75);
  }

  button {
    width: 100%;
    margin-top: 24px;
  }
}
@media (max-width: 720px) and (max-height: 420px) {
  .hero-card {
    padding-block: 16px;
  }

  h1 {
    font-size: clamp(1.75rem, 6vw, 2.25rem);
  }

  .eyebrow {
    margin-bottom: 8px;
  }

  .subtitle,
  button {
    margin-top: 12px;
  }
}
</style>
