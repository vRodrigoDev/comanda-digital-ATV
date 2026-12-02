package br.com.comandadigital.dto;

import jakarta.validation.constraints.NotBlank;

public record TagRequest(
		@NotBlank(message = "Nome da tag é obrigatório") String nome
) {
}