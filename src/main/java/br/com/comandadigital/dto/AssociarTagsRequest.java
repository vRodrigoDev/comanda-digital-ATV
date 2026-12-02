package br.com.comandadigital.dto;

import jakarta.validation.constraints.Size;
import java.util.List;

public record AssociarTagsRequest(
		@Size(min = 1, message = "Pelo menos um nome de tag deve ser informado") List<String> nomes
) {
}