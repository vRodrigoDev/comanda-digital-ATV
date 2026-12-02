package br.com.comandadigital.dto;

import jakarta.validation.constraints.NotNull;

public record CriarMesaRequest(
		@NotNull(message = "Número da mesa é obrigatório") Integer numero
) {
}