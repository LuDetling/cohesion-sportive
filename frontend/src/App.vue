<script setup>
import { RouterView } from 'vue-router'
import Footer from './components/Footer.vue';
import { ref, onMounted, onBeforeUnmount } from 'vue';

const toggleMenu = () => {
  const burger = document.querySelector('.burger-menu');
  const navMobile = document.querySelector('.nav-mobile');
  burger.classList.toggle('active');
  navMobile.classList.toggle('active');
}

const activeSection = ref('')
const isScrolled = ref(false)

const checkActiveSection = () => {
  const scrollPosition = window.scrollY;
  isScrolled.value = scrollPosition > 20;
  const windowHeight = window.innerHeight;
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollPosition > sectionTop - windowHeight / 2 && scrollPosition < sectionTop + sectionHeight - windowHeight / 2) {
      activeSection.value = section.id;
    }
  });
}

// Uniquement dans le navigateur (pas pendant le pré-rendu)
onMounted(() => {
  window.addEventListener('scroll', checkActiveSection, { passive: true });
  checkActiveSection();
});
onBeforeUnmount(() => window.removeEventListener('scroll', checkActiveSection));

</script>

<template>
  <header>
    <div class="wrapper" :class="{ scrolled: isScrolled }">
      <nav class="nav">
        <div class="nav-content">
          <a href="#who" :class="{ 'active': activeSection === 'who' }">
            <p>A propos</p>
            <p>A propos</p>
          </a>
          <a href="#whyme" :class="{ 'active': activeSection === 'whyme' }">
            <p>Pourquoi moi ?</p>
            <p>Pourquoi moi ?</p>
          </a>
        </div>
        <a href="/" class="logo-menu" aria-label="Cohésion Sportive - accueil"><img src="@/assets/images/cohésion+sportive+(1)-1920w.webp" alt="Logo Cohésion Sportive"
            width="100" height="100"></a>
        <div class="nav-content">
          <a href="#services" :class="{ 'active': activeSection === 'services' }">
            <p>Services & tarifs</p>
            <p>Services & tarifs</p>
          </a>
          <a href="#contact" :class="{ 'active': activeSection === 'contact' }">
            <p>Contact</p>
            <p>Contact</p>
          </a>
        </div>
      </nav>
      <div class="nav-burger">
        <a href="/" class="logo-menu" aria-label="Cohésion Sportive - accueil"><img src="@/assets/images/cohésion+sportive+(1)-1920w.webp" alt="Logo Cohésion Sportive"
            width="100" height="100"></a>
        <button class="burger-menu" @click="toggleMenu" aria-label="burger menu">
          <div class="burger burger-top"></div>
          <div class="burger burger-bot"></div>
        </button>
      </div>
      <nav class="nav-mobile">
        <div class="mobile">
          <a href="#who" :class="{ 'active': activeSection === 'who' }">A propos</a>
          <a href="#whyme" :class="{ 'active': activeSection === 'whyme' }">Pourquoi moi ?</a>
          <a href="#services" :class="{ 'active': activeSection === 'services' }">Services & tarifs</a>
          <a href="#contact" :class="{ 'active': activeSection === 'contact' }">Contact</a>
        </div>
      </nav>
    </div>
  </header>

  <RouterView />
  <a href="https://calendly.com/cohesion-sportive"
    class="calendly" target="_blank" rel="noopener" aria-label="Prendre rendez-vous sur Calendly">
    <font-awesome-icon :icon="['fas', 'calendar-days']" />
  </a>

  <Footer />
</template>

<style scoped lang="scss">
@keyframes calendly-pulse {
  0% {
    scale: 1;
    opacity: .8;
  }

  70%,
  100% {
    scale: 1.7;
    opacity: 0;
  }
}

.calendly {
  position: fixed;
  right: 2rem;
  bottom: 2rem;
  font-size: 2rem;
  background-color: #ad550f;
  color: #f8f6f6;
  border-radius: 50%;
  height: 55px;
  width: 55px;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: background-color .3s, box-shadow .3s;
  box-shadow: 0 4px 12px -2px rgba($color: #000000, $alpha: .45);

  // icône bien centrée dans le rond
  svg {
    display: block;
  }

  // Survol sans mouvement : fond plus foncé et ombre plus marquée
  &:hover {
    background-color: #8f450b;
    box-shadow: 0 6px 18px -4px rgba($color: #000000, $alpha: .6);
  }

  // Onde qui attire l'attention sur la prise de rendez-vous
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px solid #ad550f;
    animation: calendly-pulse 2.8s ease-out infinite;
    pointer-events: none;
  }
}

.wrapper {
  position: fixed;
  width: 100%;
  z-index: 1000;
  background-color: rgba($color: #f8f6f6, $alpha: .9);
  backdrop-filter: blur(5px);
  transition: box-shadow .4s, background-color .4s;

  &.scrolled {
    box-shadow: 0 6px 24px -12px rgba($color: #000000, $alpha: .35);
  }

  @media all and (max-width: 900px) {
    background-color: #f8f6f6;
  }
}

.nav-mobile {
  position: fixed;
  right: 0;
  top: 119px;
  background-color: #f8f6f6;
  z-index: 12000;
  padding: 2rem;
  display: none;
  transform: translateX(101%);
  transition: .5s;
  border-bottom-left-radius: 20px;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -20px;
    width: 20px;
    height: 50px;
    background-color: transparent;
    border-top-right-radius: 25px;
    box-shadow: 1px -20px 0 0 #f8f6f6;
  }

  &.active {
    transform: translateX(0);
  }

  @media screen and (max-width: 900px) {
    display: block;
  }

  .mobile {
    display: flex;
    flex-direction: column;
    gap: 1rem;

    a {
      color: black;
      text-decoration: none;

      &.active {
        color: #ad550f;
      }

      &:hover {
        color: #ad550f;
      }
    }
  }
}

.nav-burger {
  display: none;
  padding: .5rem 2rem;

  @media screen and (max-width: 900px) {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .burger-menu {
    background-color: transparent;
    border: none;
    cursor: pointer;
    padding: 1rem;
    position: relative;
    z-index: 1000;
    align-items: center;
    justify-content: center;

    .burger {
      width: 30px;
      height: 3px;
      background-color: #ad550f;
      transition: .3s;
      border-radius: 8px;
      left: 0;
    }

    .burger-top {
      transform: translateY(5px);
      position: absolute;
    }

    .burger-bot {
      transform: translateY(-5px);
      position: absolute;
    }

    &.active {
      .burger-top {
        transform: rotate(135deg) translateY(0);
      }

      .burger-bot {
        transform: rotate(-135deg) translateY(0);
      }
    }
  }
}

img {
  width: 100px;
}

.nav {
  display: flex;
  justify-content: center;
  width: 100%;
  align-items: center;
  overflow: hidden;
  max-width: 1500px;
  margin: auto;
  flex-wrap: wrap;

  @media screen and (max-width: 900px) {
    display: none;
  }

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    padding: .5rem 1rem;
    transition: .3s;
    color: black;
    overflow: hidden;
    position: relative;

    &.active {
      color: #ad550f;
    }

    &:not(.logo-menu) {

      p {
        transition: transform .5s, opacity .3s, color .3s;
      }

      p:first-child {
        position: absolute;
        transform: translateY(-30px);
        opacity: 0;
      }

      p:last-child {
        transform: translateY(0);
        opacity: 1;
      }

      &:hover {
        p:first-child {
          transform: translateY(0);
          opacity: 1;
          color: #ad550f;
        }

        p:last-child {
          transform: translateY(30px);
          opacity: 0;
          color: #ad550f;
        }
      }
    }

  }


  .nav-content {
    display: flex;
    align-items: center;
    width: 270px;
    justify-content: space-between;

    @media (max-width: 900px) {
      width: auto;
      display: none;
    }
  }
}

main {
  margin-top: 5rem;
}

footer {
  margin-top: auto;
}
</style>
