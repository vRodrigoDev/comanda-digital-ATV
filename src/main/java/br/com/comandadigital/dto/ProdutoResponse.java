package br.com.comandadigital.dto;

import br.com.comandadigital.domain.Produto;
import br.com.comandadigital.domain.TagProduto;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

public record ProdutoResponse(
        Long id,
        String nome,
        BigDecimal preco,
        boolean disponivel,
        List<String> tags
) {
    public static ProdutoResponse from(Produto produto) {
        List<String> nomesTags = produto.getTags().stream()
                .map(TagProduto::getNome)
                .sorted()
                .toList();
        return new ProdutoResponse(
                produto.getId(),
                produto.getNome(),
                produto.getPreco(),
                produto.isDisponivel(),
                nomesTags
        );
    }
}
