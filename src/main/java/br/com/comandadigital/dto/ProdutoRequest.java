package br.com.comandadigital.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import java.math.BigDecimal;

public record ProdutoRequest(
		@NotBlank(message = "Nome é obrigatório") String nome,
		@NotNull(message = "Preço é obrigatório") @Positive(message = "Preço deve ser positivo") BigDecimal preco
) {
}