import Image from "next/image";
import styles from "@/app/page.module.css";

export type Pokemon = {
    name: string;
    url: string;
};

export default function PokemonList({ pokemons }: { pokemons: Pokemon[] }) {
    return (
        <ul className={styles.grid}>
            {pokemons.map((pokemon) => {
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
    );
}