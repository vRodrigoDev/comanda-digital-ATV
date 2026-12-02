package br.com.comandadigital.service;

import br.com.comandadigital.domain.TagProduto;
import br.com.comandadigital.dto.TagResponse;
import br.com.comandadigital.repository.TagProdutoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class TagService {

    private final TagProdutoRepository tagRepository;

    public TagService(TagProdutoRepository tagRepository) {
        this.tagRepository = tagRepository;
    }

    public TagResponse criarTag(String nome) {
        String nomeNormalizado = nome == null ? "" : nome.trim().toUpperCase();
        TagProduto salva = tagRepository.findByNomeIgnoreCase(nomeNormalizado)
                .orElseGet(() -> tagRepository.save(new TagProduto(nomeNormalizado)));
        return new TagResponse(salva.getId(), salva.getNome());
    }

    @Transactional(readOnly = true)
    public List<TagResponse> listarTags() {
        return tagRepository.findAll().stream()
                .map(tag -> new TagResponse(tag.getId(), tag.getNome()))
                .toList();
    }
}