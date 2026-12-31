<template>
  <footer class="site-footer">
    <div class="image-wrapper">
      <template v-for="character in characters" :key="character.image">
        <span v-if="character.speech" class="speech">{{ character.speech }}</span>
        <span
          class="image"
          :class="{
            'sidekick-image': character.sidekick,
            popping: popping[character.image] && !character.sidekick,
            'sidekick-popping': popping[character.image] && character.sidekick,
          }"
          @click="pop(character.image)"
        >
          <img :src="character.image" :alt="character.alt" />
          <CharacterEyes v-if="character.eyes" v-bind="character.eyes" />
        </span>
      </template>
    </div>

    <template v-if="isHome">
      <button type="button" class="privacy-link" @click="openPrivacy">Privacy</button>

      <dialog
        ref="privacyDialog"
        class="privacy-dialog"
        aria-labelledby="privacy-title"
        aria-describedby="privacy-description"
        @click="handleBackdropClick"
      >
        <div class="privacy-content">
          <button
            type="button"
            class="close-button"
            aria-label="Close privacy policy"
            @click="closePrivacy"
          >
            <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
              <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
          </button>
          <h2 id="privacy-title">Privacy Policy</h2>
          <p id="privacy-description">
            CodeToys.dev does not intentionally set cookies or send your game statistics to a server.
            Game statistics are saved in your browser's local storage, so they remain on this device.
            So is any code you write in Vue Sandbox. You can remove them by clearing this site's
            browser data.
          </p>
          <p>
            If you choose to sync your scores, they are also saved on our server under a random code,
            with no name or email address. You can delete them at any time on the sync page, and they
            are deleted automatically if nobody uses the code for a year.
          </p>
          <p>
            This site is hosted on Cloudflare, which may process standard technical request data to
            deliver and protect the site.
          </p>
        </div>
      </dialog>
    </template>
  </footer>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { useRoute } from "vue-router";
import CharacterEyes from "@/components/CharacterEyes.vue";
import type { FooterCharacter } from "@/data/footers";

defineProps<{ characters: FooterCharacter[] }>();

const route = useRoute();
const isHome = computed(() => route.name === "home");

const privacyDialog = ref<HTMLDialogElement | null>(null);

function openPrivacy() {
  privacyDialog.value?.showModal();
}

function closePrivacy() {
  privacyDialog.value?.close();
}

function handleBackdropClick(event: MouseEvent) {
  if (event.target === event.currentTarget) {
    closePrivacy();
  }
}

// which characters are mid-wobble, by image; cleared and set again so a
// second click restarts the animation
const popping = ref<Record<string, boolean>>({});

function pop(image: string) {
  popping.value[image] = false;
  requestAnimationFrame(() => {
    popping.value[image] = true;
  });
}
</script>

<style scoped>
.site-footer {
  position: relative;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: 10px;
  background: var(--game-blue);
  overflow: clip;
}

.image-wrapper {
  display: flex;
  align-items: center;
  gap: 0.15rem;
}

.image {
  position: relative;
  height: 80px;
  transform-origin: bottom center;
}

.image img {
  display: block;
  height: 100%;
}

.sidekick-image {
  align-self: flex-end;
  margin-left: 1rem;
  height: 40px;
}

@media (min-width: 1200px) {
  .image {
    height: 100px;
  }

  .sidekick-image {
    height: 50px;
  }
}

.popping {
  animation: character-pop 0.8s ease-in-out;
}

@keyframes character-pop {
  0%,
  100% {
    transform: translateY(0) rotate(0);
  }
  25% {
    transform: translateY(-10px) rotate(-4deg) scale(1.04);
  }
  50% {
    transform: translateY(-2px) rotate(3deg) scale(1.02);
  }
  75% {
    transform: translateY(-6px) rotate(-2deg) scale(1.03);
  }
}

.sidekick-popping {
  animation: sidekick-pop 0.8s ease-in-out;
}

@keyframes sidekick-pop {
  0%,
  100% {
    transform: translateY(0) rotate(0);
  }
  25% {
    transform: translateY(-10px) rotate(4deg) scale(1.04);
  }
  50% {
    transform: translateY(-2px) rotate(-3deg) scale(1.02);
  }
  75% {
    transform: translateY(-6px) rotate(2deg) scale(1.03);
  }
}

.speech {
  /* font-family: 'Fredoka', sans-serif; */
  font-size: 1.25rem;
  font-weight: 700;
  color: #ff80ab;
  margin-top: -2.7em;
  transform: rotate(-5deg);
  user-select: none;
}

.privacy-link {
  position: absolute;
  right: 10px;
  bottom: 10px;
  padding: 0.2rem 0;
  border: 0;
  background: transparent;
  color: rgba(255, 255, 255, 0.65);
  font-family: 'Fredoka', sans-serif;
  font-size: 0.9rem;
  cursor: pointer;
  text-decoration: underline;
  text-decoration-color: transparent;
  text-underline-offset: 0.2rem;
  transition:
    color 0.2s ease,
    text-decoration-color 0.2s ease;
}

.privacy-link:hover,
.privacy-link:focus-visible {
  color: #fff;
  text-decoration-color: currentColor;
}

.privacy-dialog {
  position: fixed;
  inset: 50% auto auto 50%;
  width: min(90vw, 520px);
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 12px;
  background: #dec2c2;
  color: #1f2933;
  box-shadow: 0 18px 55px rgba(0, 0, 0, 0.35);
  transform: translate(-50%, -50%);
}

.privacy-dialog::backdrop {
  background: rgba(7, 19, 28, 0.72);
}

.privacy-content {
  position: relative;
  padding: 2rem;
  font-family: 'Fredoka', sans-serif;
  font-size: 1.1rem;
  line-height: 1.6;
}

.privacy-content h2 {
  margin-bottom: 1rem;
  font-size: 1.5rem;
  font-weight: 600;
}

.privacy-content p + p {
  margin-top: 1rem;
}

.close-button {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: #eef1f4;
  color: #1f2933;
  cursor: pointer;
}

.close-button:hover,
.close-button:focus-visible {
  background: #dde3e8;
}

@media (prefers-reduced-motion: reduce) {
  .popping,
  .sidekick-popping {
    animation: none;
  }
}
</style>
