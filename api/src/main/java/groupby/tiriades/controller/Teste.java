package groupby.tiriades.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/teste")
@AllArgsConstructor
public class Teste {
    @GetMapping
    public String hello(){
        return "Ola mundo";
    }
}
