package br.com.comandadigital.service;

import br.com.comandadigital.domain.Mesa;
import br.com.comandadigital.exception.ConflitoException;
import br.com.comandadigital.exception.ResourceNotFoundException;
import br.com.comandadigital.repository.MesaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class MesaService {

    private final MesaRepository mesaRepository;

    public MesaService(MesaRepository mesaRepository) {
        this.mesaRepository = mesaRepository;
    }

    @Transactional
    public Mesa cadastrar(Integer numero) {
        if (numero == null || numero <= 0) {
            throw new IllegalArgumentException("O número da mesa deve ser positivo.");
        }

        if (mesaRepository.existsByNumero(numero)) {
            throw new ConflitoException("Já existe uma mesa cadastrada com o número " + numero);
        }

        Mesa novaMesa = new Mesa(numero);
        return mesaRepository.save(novaMesa);
    }

    @Transactional(readOnly = true)
    public List<Mesa> listarTodas() {
        return mesaRepository.findAll();
    }

    @Transactional(readOnly = true)
    public List<Mesa> listarLivres() {
        return mesaRepository.findByOcupadaFalse();
    }

    @Transactional(readOnly = true)
    public Mesa buscarPorNumero(Integer numero) {
        return mesaRepository.findByNumero(numero)
                .orElseThrow(() -> new ResourceNotFoundException("Mesa número " + numero + " não encontrada."));
    }
}