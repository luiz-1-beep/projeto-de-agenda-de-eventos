package com.example.agenda.controller;

import com.example.agenda.model.Evento;
import com.example.agenda.repository.EventoRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
public class EventoController {

    @Autowired
    private EventoRepository eventoRepository;

    // Lista eventos
    @GetMapping("/")
    public String home(Model model) {
    model.addAttribute("eventos", eventoRepository.findAll());
    model.addAttribute("evento", new Evento());
    return "index";
}


    // Abre formulário novo
    @GetMapping("/cadastro")
    public String abrirFormulario(Model model) {
        model.addAttribute("evento", new Evento());
        return "cadastro";
    }

    // Salva evento
    @PostMapping("/salvar")
    public String salvarEvento(@ModelAttribute Evento evento) {
        eventoRepository.save(evento);
        return "redirect:/";
    }

    // Editar evento
    @GetMapping("/editar/{id}")
    public String editarEvento(@PathVariable Long id, Model model) {
        Evento evento = eventoRepository.findById(id).orElse(null);
        model.addAttribute("evento", evento);
        return "cadastro";
    }

    // Deletar evento
    @GetMapping("/deletar/{id}")
    public String deletarEvento(@PathVariable Long id) {
        eventoRepository.deleteById(id);
        return "redirect:/";
    }
}

