package com.model;

public class Pokemon {

	private String name = "";
	
	private String type = "";
	
	private String move = "";
	
	private Long pokedexNumber = 0L;
	
	public String getName() {
		return name;
	}
	public void setName(String name) {
		this.name = name;
	}
	public String getType() {
		return type;
	}
	public void setType(String type) {
		this.type = type;
	}
	public String getMove() {
		return move;
	}
	public void setMove(String move) {
		this.move = move;
	}
	public Long getPokedexNumber() {
		return pokedexNumber;
	}
	public void setPokedexNumber(Long pokedexNumber) {
		this.pokedexNumber = pokedexNumber;
	}
	
}
