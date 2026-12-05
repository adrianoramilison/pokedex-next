import Image from "next/image";
import styles from "./page.module.css";

type Pokemon = {
  name: string;
  url: string;
};

type PokemonResponse = {
  results: Pokemon[];
}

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
        <ul className={styles.grid}>
            {data.results.map((pokemon)=> {
               const id = pokemon.url.split("/").filter(Boolean).pop();
                const spriteUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

               return (
                   <li key={pokemon.name} className={styles.card}>
                       <Image src={spriteUrl} alt={pokemon.name} width={80} height={80} />
                       <p>{id}. {pokemon.name}</p>
                   </li>
               );
            })}
        </ul>
      </main>
  );
}
