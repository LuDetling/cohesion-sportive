<template>
    <footer>
        <a href="/" aria-label="Cohésion Sportive - retour en haut" class="logo-footer">
            <img src="@/assets/images/logo-sans-texte.webp" alt="" width="70" height="87" loading="lazy">
        </a>
        <div>
            <div>Le Mans, France</div>
            <div>72000</div>
        </div>
        <div>
            <p class="footer-title">Contactez-moi</p>
            <a href="tel:+33674615790">06 74 61 57 90</a>
            <a href="mailto:cohesion.sportive@outlook.com">cohesion.sportive@outlook.com</a>
        </div>
        <div>
            <p class="footer-title">Me retrouver</p>
            <div class="social">
                <a href="https://www.linkedin.com/in/chloe-douguedroit-649896331/" target="_blank" rel="noopener"
                    aria-label="LinkedIn de Chloé Douguedroit">
                    <font-awesome-icon :icon="['fab', 'linkedin-in']" />
                </a>
                <a href="https://www.instagram.com/cohesion.sportive/" target="_blank" rel="noopener" aria-label="Instagram Cohésion Sportive">
                    <font-awesome-icon :icon="['fab', 'instagram']" />
                </a>
            </div>
        </div>
    </footer>
</template>
<script setup>

</script>
<style lang="scss" scoped>
footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    max-width: 1500px;
    width: 100%;
    padding: 50px;
    margin: auto;
    gap: 2rem;

    .logo-footer {
        @media screen and (max-width: 550px) {
            margin: auto;
        }
    }

    >div {
        padding: .5rem 0;
        line-height: 1.5;

        @media screen and (max-width: 900px) {
            width: calc(50% - 1rem);
        }

        @media screen and (max-width: 550px) {
            width: 100%;
            text-align: center;

            a {
                margin: auto;
            }
        }

        &:not(:first-child) {
            padding-left: 1rem;
            border-left: 1px solid #cad3d0;

            @media screen and (max-width: 900px) {
                border: none;
                padding: 0;
            }
        }

        .footer-title {
            font-size: 15px;
            font-weight: bold;
            margin-bottom: .5rem;
        }

        a {
            display: block;
            color: #ad550f;
            text-decoration: none;
            transition: .3s;
            width: fit-content;
            word-break: break-word;

            &:hover {
                color: black;
            }
        }

        .social {
            display: flex;
            gap: 1rem;

            @media screen and (max-width: 550px) {
                justify-content: center;
            }

            a {
                font-size: 1.1rem;
                margin: 0;
            }
        }
    }
}

img {
    width: 70px;
}
</style>