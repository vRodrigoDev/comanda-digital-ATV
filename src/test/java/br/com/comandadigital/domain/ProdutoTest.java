package br.com.comandadigital.domain;

import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.*;

class ProdutoTest {

    @Test
    void deveCriarProdutoComNomeEPrecoValidos() {
        Produto produto = new Produto("Hambúrguer", new BigDecimal("15.90"));
        assertNotNull(produto);
        assertEquals("Hambúrguer", produto.getNome());
        assertEquals(new BigDecimal("15.90"), produto.getPreco());
        assertTrue(produto.isDisponivel());
    }

    @Test
    void naoDeveCriarProdutoComNomeNulo() {
        assertThrows(IllegalArgumentException.class, () -> new Produto(null, new BigDecimal("10.00")));
    }

    @Test
    void naoDeveCriarProdutoComNomeVazio() {
        assertThrows(IllegalArgumentException.class, () -> new Produto("", new BigDecimal("10.00")));
    }

    @Test
    void naoDeveAtualizarPrecoNegativo() {
        Produto produto = new Produto("Produto", new BigDecimal("10.00"));
        assertThrows(IllegalArgumentException.class, () -> produto.atualizarPreco(new BigDecimal("-5.00")));
    }

    @Test
    void naoDeveAtualizarPrecoZero() {
        Produto produto = new Produto("Produto", new BigDecimal("10.00"));
        assertThrows(IllegalArgumentException.class, () -> produto.atualizarPreco(new BigDecimal("0")));
    }

    @Test
    void devePausarVenda() {
        Produto produto = new Produto("Produto", new BigDecimal("10.00"));
        produto.pausarVenda();
        assertFalse(produto.isDisponivel());
    }

    @Test
    void deveReativarVenda() {
        Produto produto = new Produto("Produto", new BigDecimal("10.00"));
        produto.pausarVenda();
        produto.reativarVenda();
        assertTrue(produto.isDisponivel());
    }
}