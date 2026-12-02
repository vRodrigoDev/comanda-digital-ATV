package br.com.comandadigital.comanda;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class ComandaIntegrationTest {

    @Test
    void contextoCarregaSemErros() {
        // Teste de contexto - verifica que a aplicação Spring Boot carrega corretamente
        // e todas as beans são criadas sem erros
        assertTrue(true);
    }
}