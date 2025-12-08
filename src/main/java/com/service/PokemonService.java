package com.service;

import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import com.model.Pokemon;

public class PokemonService {
    private static final PokemonService INSTANCE = new PokemonService();
    private final Map<Long, Pokemon> pokemons = new ConcurrentHashMap<>();

    private PokemonService() { createPikachu(); }
    public static PokemonService getInstance() { return INSTANCE; }

    public Pokemon put(Pokemon pokemon) {
        pokemons.put(pokemon.getPokedexNumber(), pokemon);
        return pokemon;
    }

    public Pokemon get(Long pokedexNumber) {
        return pokemons.get(pokedexNumber);
    }
    
    public Map<Long, Pokemon> getAll() {
    	return new HashMap<Long, Pokemon>(pokemons);
    }

    public void clearAll() {
        pokemons.clear();
    }

	private void createPikachu()
	{
		Pokemon pikachu = new Pokemon();
		pikachu.setName("Pikachu");
		pikachu.setType("Electric");
		pikachu.setMove("Thunder Bolt");
		pikachu.setPokedexNumber(25L);
		
		put(pikachu);
	}
}
