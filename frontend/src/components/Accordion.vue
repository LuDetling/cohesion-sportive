<script setup>
// Accordéon commun au site (FAQ, services).
// Basé sur <details> : le contenu est dans le HTML pré-rendu (bon pour le SEO)
// et fonctionne même sans JavaScript.
defineProps({
    title: { type: String, required: true },
    // balise du titre, pour garder une hiérarchie h2 > h3 > h4 correcte
    titleTag: { type: String, default: 'h3' },
    // les accordéons qui partagent le même name s'excluent : en ouvrir un ferme les autres
    name: { type: String, default: undefined },
    // 'light' sur fond clair, 'dark' sur fond sombre / image
    variant: { type: String, default: 'light' },
})

const emit = defineEmits(['toggle'])
</script>

<template>
    <details class="accordion" :class="`accordion--${variant}`" :name="name"
        @toggle="emit('toggle', $event.target.open)">
        <summary>
            <component :is="titleTag" class="accordion-title">{{ title }}</component>
        </summary>
        <div class="accordion-body">
            <slot />
        </div>
    </details>
</template>

<style lang="scss" scoped>
@keyframes accordion-in {
    from {
        opacity: 0;
        translate: 0 -8px;
    }
}

.accordion {
    --accordion-accent: #ad550f;
    --accordion-line: #cad3d0;
    --accordion-title: inherit;

    border-bottom: 1px solid var(--accordion-line);

    &--dark {
        --accordion-accent: #f0a35e;
        --accordion-line: rgba(255, 255, 255, .45);
        --accordion-title: #ffffff;
    }

    // Ouverture en douceur (navigateurs récents, sinon ouverture classique)
    &::details-content {
        block-size: 0;
        overflow: hidden;
        transition: block-size .45s cubic-bezier(.2, .65, .3, 1), content-visibility .45s allow-discrete;
    }

    &[open]::details-content {
        block-size: auto;
    }

    &[open] .accordion-body {
        animation: accordion-in .5s .05s ease backwards;
    }

    &[open] summary::after {
        transform: rotate(45deg);
    }

    // Titre coloré tant que l'accordéon est ouvert (comme au survol)
    &[open] .accordion-title {
        color: var(--accordion-accent);
    }
}

summary {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding: 1.25rem 0;
    cursor: pointer;
    list-style: none;

    &::-webkit-details-marker {
        display: none;
    }

    &::after {
        content: "+";
        flex-shrink: 0;
        color: var(--accordion-accent);
        font-size: 1.5rem;
        line-height: 1;
        transition: transform .3s;
    }

    &:hover .accordion-title {
        color: var(--accordion-accent);
    }

    &:focus-visible {
        outline: 2px solid var(--accordion-accent);
        outline-offset: 4px;
    }
}

.accordion-title {
    font-size: 17px;
    font-weight: bold;
    line-height: 1.4;
    color: var(--accordion-title);
    transition: color .3s;
}

.accordion-body {
    padding-bottom: 1.25rem;
}
</style>
