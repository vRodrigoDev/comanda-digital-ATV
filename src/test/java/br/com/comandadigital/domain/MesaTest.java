package br.com.comandadigital.domain;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class MesaTest {

    @Test
    void deveCriarMesaComNumeroValido() {
        Mesa mesa = new Mesa(5);
        assertNotNull(mesa);
        assertEquals(Integer.valueOf(5), mesa.getNumero());
        assertFalse(mesa.isOcupada());
    }

    @Test
    void naoDeveCriarMesaComNumeroNegativo() {
        assertThrows(IllegalArgumentException.class, () -> new Mesa(-1));
    }

    @Test
    void naoDeveCriarMesaComZero() {
        assertThrows(IllegalArgumentException.class, () -> new Mesa(0));
    }

    @Test
    void deveLiberarMesa() {
        Mesa mesa = new Mesa(5);
        mesa.liberar();
        assertFalse(mesa.isOcupada());
    }
}