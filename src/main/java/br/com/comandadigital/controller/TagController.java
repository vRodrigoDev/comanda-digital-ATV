package br.com.comandadigital.controller;

import br.com.comandadigital.dto.TagRequest;
import br.com.comandadigital.dto.TagResponse;
import br.com.comandadigital.service.TagService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.validation.annotation.Validated;

import java.util.List;

@RestController
@RequestMapping("/tags")
@Validated
public class TagController {

    private final TagService tagService;

    public TagController(TagService tagService) {
        this.tagService = tagService;
    }

    @PostMapping
    public ResponseEntity<TagResponse> criarTag(@Valid @RequestBody TagRequest request) {
        TagResponse salva = tagService.criarTag(request.nome());
        return ResponseEntity.created(
                org.springframework.web.servlet.support.ServletUriComponentsBuilder.fromCurrentRequest()
                        .path("/{id}")
                        .buildAndExpand(salva.id())
                        .toUri()
        ).body(salva);
    }

    @GetMapping
    public List<TagResponse> listarTags() {
        return tagService.listarTags();
    }
}