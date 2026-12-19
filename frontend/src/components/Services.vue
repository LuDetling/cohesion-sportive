<template>
    <section>
        <h2>Découvrez mes services & tarifs</h2>
        <div class="flex-content">
            <div class="left-content">
                <div class="left-content-background" ref="bgLeft">
                    <div class="content">
                        <h3>Coaching à domicile</h3>
                        <a href="https://calendly.com/cohesion-sportive"
                            class="btn btn-border" target="_blank" rel="noopener">Réserver mon coaching</a>
                        <div class="arrow">↓</div>
                        <Accordion title="Votre accompagnement en détail" title-tag="h4" variant="dark" name="services-domicile"
                            @toggle="onToggle('leftTop', 'left', $event)">
                                <ul>
                                    <li>Appel avant la première séance : Un échange pour cerner vos objectifs, vos
                                        besoins
                                        spécifiques, et définir ensemble une séance qui vous convient.</li>
                                    <li>Encadrement en présentiel à chaque séance : Bénéficiez de corrections précises,
                                        d'ajustements de mouvements et de conseils pour améliorer chaque exercice en
                                        toute
                                        sécurité.</li>
                                    <li>Disponibilité par mails, SMS, réseaux sociaux : Astuces pour l’échauffement, la
                                        récupération, la mobilité...
                                    </li>
                                    <li>Appel de fin de programme (ou directement après la dernière séance) : Évaluation
                                        de
                                        vos progrès et discussion sur les prochaines étapes pour prolonger vos succès.
                                    </li>
                                </ul>
                            </Accordion>
                        <Accordion title="Pourquoi choisir cette prestation ?" title-tag="h4" variant="dark" name="services-domicile"
                            @toggle="onToggle('leftBottom', 'left', $event)">
                                <ul>
                                    <li>Le premier avantage du coaching à domicile, c’est ma présence pour vous soutenir
                                        à
                                        chaque séance. Vous bénéficiez d’une motivation en temps réel, vous permettant
                                        d’être constant dans votre routine.</li>
                                    <li>En vous accompagnant, je m’assure de la bonne exécution de vos mouvements sur
                                        les
                                        différents exercices. Je m’adapte selon votre forme du jour.</li>
                                    <li>Avec son travail et sa vie de famille, il peut être difficile de libérer du
                                        temps
                                        pour s’entraîner. Profitez d'un coaching sur-mesure et sans déplacements,
                                        intégrable
                                        facilement à votre quotidien.</li>
                                    <li>De plus, si vous ne sentez pas à l’aise dans une salle de sport, s’entraîner à
                                        domicile est tout à fait adapté. Loin du regard des autres, vous restez
                                        concentré
                                        sur votre séance et vos sensations. La progression est assurée.</li>
                                </ul>
                            </Accordion>
                    </div>
                </div>


                <div class="offre">
                    <h3>Coaching individuel</h3>
                    <div class="offre-seance">50€ HT/séance</div>
                    <p class="text-seance">Chaque séance sera limitée à 1 heure maximum</p>
                    <a href="https://calendly.com/cohesion-sportive"
                        class="btn btn-border-brown" target="_blank" rel="noopener">Réserver mon coaching</a>
                    <h4>Parrainage</h4>
                    <ul>
                        <li>1 séance offerte pour le parrain*</li>
                        <li>Première séance offerte pour le parrainé*</li>
                    </ul>
                    <div class="text">
                        <p>*Un minimum de 5 séances effectuées est requis pour accéder au parrainage.
                        </p>
                        <p>*Limité à 5 parrainages par personne par an.</p>
                    </div>
                </div>

            </div>



            <!-- RIGHT CONTENT -->
            <div class="right-content">
                <div class="right-content-background" ref="bgRight">
                    <div class="content">
                        <h3>Coaching en ligne</h3>
                        <a href="https://calendly.com/cohesion-sportive"
                            class="btn btn-border" target="_blank" rel="noopener">Réserver mon coaching</a>
                        <div class="arrow">↓</div>
                        <Accordion title="Votre accompagnement en détail" title-tag="h4" variant="dark" name="services-en-ligne"
                            @toggle="onToggle('rightTop', 'right', $event)">
                                <ul>
                                    <li>Appel de début de programme : Un premier échange pour comprendre vos
                                        objectifs,
                                        votre mode de vie et définir le plan qui vous convient.</li>
                                    <li>Suivi régulier : Des suivis, hebdomadaires, bimensuels ou mensuels.
                                    </li>
                                    <li>Disponibilité par mails, SMS, réseaux sociaux : Astuces pour l’échauffement,
                                        la
                                        récupération, la mobilité...
                                    </li>
                                    <li>Appel de fin de programme : Pour faire le point sur les progrès réalisés et
                                        envisager la suite de votre parcours sportif.
                                    </li>
                                </ul>
                            </Accordion>
                        <Accordion title="Pourquoi choisir cette prestation ?" title-tag="h4" variant="dark" name="services-en-ligne"
                            @toggle="onToggle('rightBottom', 'right', $event)">
                                <ul>
                                    <li>Le coaching en ligne vous permet d’organiser vos séances en fonction de
                                        votre
                                        rythme
                                        et de votre emploi du temps.</li>
                                    <li>De plus, selon vos préférences, vous choisissez le lieu d’entraînement qui
                                        vous
                                        convient (salle de sport, en extérieur ou à domicile). Un programme
                                        personnalisé
                                        est
                                        conçu pour vous, selon vos besoins et vos objectifs.</li>
                                    <li>La communication via les outils numériques permet un suivi régulier de vos
                                        progrès.
                                    </li>
                                    <li>Je me rends disponible pour répondre à vos questionnements, corriger vos
                                        postures,
                                        vos exécutions.
                                    </li>
                                    <li>Grâce à mes messages d’encouragements, vous gardez la motivation. Votre
                                        coach
                                        est là
                                        pour encourager, remotiver en cas de baisse d'énergie, et célébrer chaque
                                        étape
                                        franchie vers votre objectif.
                                    </li>
                                </ul>
                            </Accordion>
                    </div>
                </div>
                <div class="tarifs">
                    <div>
                        <h3>Programme en ligne</h3>
                        <p class="text-seance">Formule et tarif adaptés à votre programme et à la fréquence de suivi.</p>
                        <a href="https://calendly.com/cohesion-sportive"
                            class="btn btn-border-brown" target="_blank" rel="noopener">Réserver mon coaching</a>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
<script setup>
import { reactive, ref, onMounted, onBeforeUnmount } from 'vue'
import Accordion from './Accordion.vue'

// Les images de fond gardent la taille qu'elles ont accordéons fermés :
// quand un accordéon s'ouvre, le bloc s'allonge sans agrandir l'image.
const ANIMATION_MS = 500 // un peu plus que l'ouverture/fermeture des accordéons (0,45 s)

const bgLeft = ref(null)
const bgRight = ref(null)
const open = reactive({ leftTop: false, leftBottom: false, rightTop: false, rightBottom: false })
const settlingUntil = { left: 0, right: 0 }

const isClosed = (side) => side === 'left'
    ? !open.leftTop && !open.leftBottom
    : !open.rightTop && !open.rightBottom

const measure = (side) => {
    const el = side === 'left' ? bgLeft.value : bgRight.value
    if (!el || !isClosed(side) || Date.now() < settlingUntil[side]) return
    el.style.setProperty('--bg-height', `${el.offsetHeight}px`)
}

const onToggle = (accordion, side, isOpen) => {
    open[accordion] = isOpen
    // On attend la fin de l'animation avant de mesurer la hauteur « fermée »
    settlingUntil[side] = Date.now() + ANIMATION_MS
    if (isClosed(side)) setTimeout(() => measure(side), ANIMATION_MS + 20)
}

let resizeObserver
onMounted(() => {
    measure('left')
    measure('right')
    // Recalcule si la largeur de l'écran ou la police change la hauteur du bloc fermé
    resizeObserver = new ResizeObserver(() => {
        measure('left')
        measure('right')
    })
    ;[bgLeft.value, bgRight.value].forEach((el) => el && resizeObserver.observe(el))
})
onBeforeUnmount(() => resizeObserver?.disconnect())
</script>

<style lang="scss" scoped>
.offre {
    h3 {
        margin-bottom: .5rem;
    }

    .offre-seance {
        font-size: 1.5rem;
        text-align: center;
        margin: auto;
        font-weight: 100;
        margin-bottom: 1rem;
    }

    .text-seance {
        text-align: center;
        font-size: 14px;
        margin-bottom: 1.5rem;
    }

    a {
        margin-bottom: 2rem;
    }

    h4 {
        font-size: 1.25rem;
        margin-bottom: 1rem;
        font-weight: bold;
    }

    ul {
        list-style: disc;
        padding: 0 20px;

        li {
            padding-left: .5rem;
            margin-bottom: 1rem;

            &::marker {
                content: "➞";
            }
        }
    }
}


section {
    max-width: 1500px;
    width: 100%;
    margin: auto;

    h2 {
        color: #ad550f;
        text-align: center;
        text-transform: uppercase;
        font-size: 1.5rem;
        line-height: 2rem;
        margin-bottom: 3rem;
    }

    .flex-content {
        display: flex;
        gap: 4rem;
        flex-wrap: wrap;

        .right-content,
        .left-content {
            width: calc(50% - 2rem);

            @media screen and (max-width: 1200px) {
                width: 100%;
            }
        }

        .left-content-background,
        .right-content-background {
            margin-right: auto;
            margin-left: auto;
            padding: 200px 50px;
            position: relative;
            margin-bottom: 3rem;
            background-repeat: no-repeat;
            background-size: cover;
            position: relative;
            border-radius: 16px;
            overflow: hidden;
            background-color: #3b3632;

            // Image de fond : hauteur figée sur le bloc fermé (voir --bg-height dans le script)
            &::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: var(--bg-height, 100%);
                background-repeat: no-repeat;
                background-size: cover;
                background-position: inherit;
                // fondu en bas pour une transition douce quand le bloc s'allonge
                mask-image: linear-gradient(to bottom, #000 88%, transparent);
            }

            @media screen and (max-width: 929px) {
                background-attachment: scroll;
            }

            @media screen and (max-width: 600px) {
                padding: 200px 25px;
            }

            &::after {
                content: '';
                width: 100%;
                height: 100%;
                background-color: rgba($color: #000000, $alpha: .7);
                position: absolute;
                top: 0;
                left: 0;
            }

            .content {
                position: relative;
                z-index: 1;

                h3 {
                    text-align: center;
                    margin-bottom: 1rem;
                }

                .btn {
                    margin: auto;
                }

                .arrow {
                    font-size: 3rem;
                    text-align: center;
                    margin: 3rem 0;
                }

                .accordion {
                    margin-bottom: .5rem;

                    ul {
                        padding: 0 40px;
                        list-style: disc;

                        @media screen and (max-width: 600px) {
                            padding: 0 20px;
                        }

                        li {
                            margin-bottom: 1.5rem;
                            line-height: 1.4;
                            font-size: 15px;
                        }
                    }
                }

            }

        }

        .left-content-background {
            &::before {
                background-image: url('@/assets/images/exo-sol.webp');
            }

            color: white;
        }

        .right-content-background {
            &::before {
                background-image: url('@/assets/images/nourriture.webp');
            }

            color: white;
            background-position: right;
        }
    }
}

.left-tarifs,
.right-tarifs {
    width: calc(50% - 1rem);

    .left-tarifs-content,
    .right-tarifs-content {
        width: 100%;
        min-width: 310px;
    }
}

.right-tarifs {
    height: 100%;

    >div {
        display: flex;
        flex-direction: column;

        .text {
            margin-top: auto;

        }
    }

    ul {
        list-style: disc;
        padding-left: 40px;

        li {
            margin-bottom: 1rem;
            line-height: 1.4;
            font-size: 15px;
        }
    }
}

.tarifs {
    display: flex;
    flex-wrap: wrap;
    gap: 2rem;
    justify-content: space-around;

    p {
        text-align: center;
        font-size: 14px;
        margin-bottom: 1.5rem;
    }
}

h3 {
    margin: 0 auto 2rem;
    text-align: center;
    text-transform: uppercase;
    font-weight: 700;
}

table {
    width: 100%;
    border-radius: 1rem;
}

table,
th,
td {
    border: 1px solid #cad3d0;
    text-align: left;
    padding: 10px;
}

thead {
    td {
        font-weight: 700;
    }
}

tbody {
    td {
        background-color: #ffffff;
        color: #ad550f;
        font-size: 15px;
    }
}

.text {
    margin: 2rem 0;
    font-size: 12px;
    line-height: 1.5;
}

.btn {
    margin: 0 auto;
}
</style>