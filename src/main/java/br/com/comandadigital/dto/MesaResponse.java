package br.com.comandadigital.dto;

import br.com.comandadigital.domain.Mesa;
import br.com.comandadigital.domain.Comanda;
import java.util.Objects;

public record MesaResponse(

    Long id,
    Integer numero,
    boolean ocupada,
    Long comandaAtualId
) {
    public static MesaResponse from(Mesa mesa) {
        Long comandaId = null;
        if (mesa.getComandaAtual() != null) {
            comandaId = mesa.getComandaAtual().getId();
        }
        return new MesaResponse(
                mesa.getId(),
                mesa.getNumero(),
                mesa.isOcupada(),
                comandaId
        );
    }
}