# Formulário de Contato

Formulário de contato responsivo desenvolvido com **HTML**, **CSS** e **JavaScript** puro, com validação em tempo real e interface moderna.

## Como clonar

```bash
git clone https://github.com/seu-usuario/formulario-contato.git
cd formulario-contato
```

> Substitua `seu-usuario/formulario-contato` pela URL do seu repositório.

## Funcionalidades

- **Campos do formulário**
  - Nome completo
  - E-mail
  - Assunto
  - Mensagem
  - Anexo de arquivo (PDF, DOC, DOCX, TXT, JPG, PNG)

- **Validação**
  - Campos obrigatórios
  - Formato de e-mail válido (regex)
  - Mensagens de erro exibidas abaixo de cada campo

- **Interface**
  - Layout limpo com fonte Poppins (Google Fonts)
  - Design responsivo para mobile
  - Feedback visual em erros (borda vermelha e mensagem)
  - Botão de envio com efeito hover

## Estrutura do Projeto

```
Formulário Com Html,Css e JavaScript/
├── index.html
├── README.md
└── src/
    ├── css/
    │   └── formulário.css
    └── js/
        └── formulário.js
```

## Como usar

1. Abra o arquivo `index.html` no navegador.
2. Preencha os campos e clique em **Enviar Mensagem**.
3. O formulário valida os dados e, se estiver tudo certo, exibe um alerta de sucesso e limpa os campos.

> **Nota:** O envio atual usa apenas um `alert`. Para enviar os dados para um servidor, é possível integrar com **Fetch API** ou **XMLHttpRequest** apontando para um backend (por exemplo, PHP, Node.js).

## Tecnologias

- HTML5
- CSS3 (Flexbox, media queries, variáveis)
- JavaScript (Vanilla)

## Licença

Projeto de estudo. Sinta-se à vontade para usar e modificar.
