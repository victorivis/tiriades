package groupby.tiriades.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/messages")
public class MessageController {
    @GetMapping
    String teste(){
        return "nao";
    }
}