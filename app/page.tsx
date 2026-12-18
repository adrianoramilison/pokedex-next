import PokemonList, { type Pokemon } from "@/components/PokemonList";
import styles from "./page.module.css";

type PokemonResponse = {
    results: Pokemon[];
};

export default async function Home() {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=100");
    if (!response.ok) {
        throw new Error("PokeAPI request failed");
    }
    const data: PokemonResponse = await response.json();

    return (
        <main className={styles.main}>
            <h1>Pokedex</h1>
            <p className={styles.subtitle}>List of {data.results.length} first Pokemon</p>
            <PokemonList pokemons={data.results} />
        </main>
    );
}