package br.com.comandadigital.domain;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class TagProdutoTest {

    @Test
    void deveCriarTagComNomeValido() {
        TagProduto tag = new TagProduto("Almoco");
        assertNotNull(tag);
        assertEquals("ALMOCO", tag.getNome());
    }

    @Test
    void naoDeveCriarTagComNomeNulo() {
        assertThrows(IllegalArgumentException.class, () -> new TagProduto(null));
    }

    @Test
    void naoDeveCriarTagComNomeVazio() {
        assertThrows(IllegalArgumentException.class, () -> new TagProduto(""));
    }

    @Test
    void deveRenomearTag() {
        TagProduto tag = new TagProduto("Almoco");
        tag.renomear("Jantar");
        assertEquals("JANTAR", tag.getNome());
    }

    @Test
    void naoDeveRenomearTagComNomeNulo() {
        TagProduto tag = new TagProduto("Almoco");
        assertThrows(IllegalArgumentException.class, () -> tag.renomear(null));
    }

    @Test
    void naoDeveRenomearTagComNomeVazio() {
        TagProduto tag = new TagProduto("Almoco");
        assertThrows(IllegalArgumentException.class, () -> tag.renomear(""));
    }
}