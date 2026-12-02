package br.com.comandadigital.controller;

import br.com.comandadigital.dto.CriarMesaRequest;
import br.com.comandadigital.dto.MesaResponse;
import br.com.comandadigital.domain.Mesa;
import br.com.comandadigital.service.MesaService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/mesas")
@Validated
public class MesaController {

    private final MesaService mesaService;

    public MesaController(MesaService mesaService) {
        this.mesaService = mesaService;
    }

    @PostMapping
    public ResponseEntity<MesaResponse> cadastrar(@Valid @RequestBody CriarMesaRequest request) {
        Mesa mesaSalva = mesaService.cadastrar(request.numero());
        return ResponseEntity.status(HttpStatus.CREATED).body(MesaResponse.from(mesaSalva));
    }

    @GetMapping
    public ResponseEntity<List<MesaResponse>> listarTodas() {
        return ResponseEntity.ok(mesaService.listarTodas().stream()
                .map(MesaResponse::from)
                .toList());
    }

    @GetMapping("/livres")
    public ResponseEntity<List<MesaResponse>> listarLivres() {
        return ResponseEntity.ok(mesaService.listarLivres().stream()
                .map(MesaResponse::from)
                .toList());
    }

    @GetMapping("/{numero}")
    public ResponseEntity<MesaResponse> buscarPorNumero(@PathVariable Integer numero) {
        return ResponseEntity.ok(MesaResponse.from(mesaService.buscarPorNumero(numero)));
    }
}