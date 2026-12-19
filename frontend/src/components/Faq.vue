<template>
    <section>
        <h2>Questions fréquentes</h2>
        <div class="faq-list">
            <Accordion title="Combien coûte une séance avec une coach sportive au Mans ?">
                <p>Le coaching individuel à domicile au Mans est à <strong>50 € HT la séance</strong>, d'une durée
                    d'1 heure maximum. Avec le parrainage, le parrain gagne une séance offerte et la personne parrainée
                    profite de sa première séance gratuite (à partir de 5 séances effectuées, dans la limite de 5
                    parrainages par an).</p>
            </Accordion>
            <Accordion title="Où se déroulent les séances de coaching ?">
                <p>Je me déplace <strong>à votre domicile au Mans (Sarthe)</strong> pour vos séances de coaching
                    sportif. Le <strong>coaching en ligne</strong> est accessible où que vous soyez : vous vous entraînez
                    là où vous le souhaitez, en salle de sport, en extérieur ou chez vous.</p>
            </Accordion>
            <Accordion title="Comment se passe le coaching sportif à domicile ?">
                <p>Tout commence par un appel pour cerner vos objectifs et vos besoins. À chaque séance, je vous
                    encadre en présentiel : corrections précises, ajustement des mouvements et conseils pour progresser
                    en toute sécurité. Entre les séances, je reste disponible par mail, SMS ou réseaux sociaux, et un
                    appel de fin de programme permet de faire le point sur vos progrès.</p>
            </Accordion>
            <Accordion title="Comment fonctionne le coaching en ligne ?">
                <p>Après un premier appel pour comprendre vos objectifs et votre mode de vie, je conçois un programme
                    personnalisé. Le suivi est hebdomadaire, bimensuel ou mensuel selon vos besoins, et je reste
                    disponible pour répondre à vos questions et corriger vos postures. Vous organisez vos séances selon
                    votre rythme et votre emploi du temps.</p>
            </Accordion>
            <Accordion title="Je suis débutant.e, est-ce adapté pour moi ?">
                <p>Oui. Je choisis des mouvements adaptés à votre niveau et à vos capacités physiques, et je vous
                    enseigne des exercices sécurisés pour progresser sans risque de blessure. L'objectif est de vous
                    rendre autonome et confiant.e, à votre rythme.</p>
            </Accordion>
            <Accordion title="Quels sont vos diplômes de coach sportif ?">
                <p>Je suis diplômée du <strong>CQP Instructeur Fitness double mention</strong>, certifiée
                    <strong>Pilates niveau 1</strong> et formée à la <strong>Cupping Therapy</strong>.
                </p>
            </Accordion>
            <Accordion title="Comment réserver une séance ?">
                <p>Vous pouvez <a href="https://calendly.com/cohesion-sportive" target="_blank" rel="noopener">réserver
                        directement en ligne</a>, m'appeler au <a href="tel:+33674615790">06 74 61 57 90</a> ou
                    m'écrire via le <a href="#contact">formulaire de contact</a>.</p>
            </Accordion>
        </div>
    </section>
</template>

<script setup>
import Accordion from './Accordion.vue'
</script>

<style lang="scss" scoped>
#faq {
    h2 {
        text-align: center;
        color: #ad550f;
        margin-bottom: 3rem;
    }

    .faq-list {
        max-width: 900px;
        margin: auto;
    }

    p {
        line-height: 1.6;
        font-size: 15px;

        a {
            color: #ad550f;
            text-decoration: underline;
        }
    }
}
</style>
