<script lang="ts">
    import type { Snippet } from 'svelte'

    interface Props {
        children?: Snippet
    }

    let { children }: Props = $props()
</script>

<button>
    {#if children}
        {@render children()}
    {/if}
</button>

<style>
button {
    border: none;
    padding: 12px 28px;
    border-radius: 6px;
    background: var(--accent);
    color: white;
    cursor: pointer;
    font-weight: 600;
    font-size: 1rem;
    transition: 0.1s ease-in-out;
}

button:hover {
    background: var(--accent-dark);
}
</style>
