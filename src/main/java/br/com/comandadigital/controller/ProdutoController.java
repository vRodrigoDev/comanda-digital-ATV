package br.com.comandadigital.controller;

import br.com.comandadigital.dto.AssociarTagsRequest;
import br.com.comandadigital.dto.ProdutoRequest;
import br.com.comandadigital.dto.ProdutoResponse;
import br.com.comandadigital.service.ProdutoService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.validation.annotation.Validated;
import java.util.List;
import java.net.URI;

@RestController
@RequestMapping("/produtos")
@Validated
public class ProdutoController {

    private final ProdutoService produtoService;

    public ProdutoController(ProdutoService produtoService) {
        this.produtoService = produtoService;
    }

    @PostMapping
    public ResponseEntity<ProdutoResponse> cadastrarProduto(@Valid @RequestBody ProdutoRequest request) {
        ProdutoResponse dto = produtoService.cadastrarProduto(request.nome(), request.preco());
        return ResponseEntity.created(URI.create("/produtos/" + dto.id())).body(dto);
    }

    @GetMapping
    public List<ProdutoResponse> listarCardapio() {
        return produtoService.listarCardapio();
    }

    @PatchMapping("/{id}/pausar")
    public ProdutoResponse pausarVenda(@PathVariable Long id) {
        return produtoService.pausarVenda(id);
    }

    @PatchMapping("/{id}/reativar")
    public ProdutoResponse reativarVenda(@PathVariable Long id) {
        return produtoService.reativarVenda(id);
    }

    @PostMapping("/{id}/tags")
    public ProdutoResponse associarTags(@PathVariable Long id, @Valid @RequestBody AssociarTagsRequest request) {
        return produtoService.associarTags(id, request.nomes());
    }
}