# Atualização ChessGame v6.0.0

Esta cópia parte do último ZIP do portfólio salvo na conversa. O card do
ChessGame foi destacado no começo dos projetos, com captura real do aplicativo,
métricas de validação local e links para código e Releases. Mantidos os demais
projetos, PDFs de currículo, contatos, idioma e tema.

Se você já fez outras alterações no repositório Portfolio, **não substitua
a pasta toda**: compare/integre somente `index.html`, `style.css` e
`js/main.js`, copie `assets/chessgame-v6.png` e preserve o restante. Teste
português/inglês, filtros e mobile. O link Releases leva à página do repositório,
sem afirmar que a v6 já está publicada.

No Git Bash, na pasta do repositório Portfolio, após revisar os arquivos:

```bash
git add index.html style.css js/main.js assets/chessgame-v6.png
git commit -m "Feature ChessGame v6 in portfolio"
git push
```

---

# Renan Kovachich — Portfólio profissional

Portfólio pessoal bilíngue, desenvolvido em HTML, CSS e JavaScript, com foco em automação de processos, integração de sistemas e análise de dados.

**Site:** [renankovachich.github.io/Portfolio](https://renankovachich.github.io/Portfolio/)

- [Português](https://renankovachich.github.io/Portfolio/?lang=pt)
- [English](https://renankovachich.github.io/Portfolio/?lang=en)
- [LinkedIn](https://www.linkedin.com/in/renan-kovachich/)

## Sobre o projeto

A versão atual preserva a foto, a identidade visual azul e os projetos pessoais do portfólio original, com uma interface responsiva, experiências e formação atualizadas, competências técnicas, seleção PT/EN, modo claro/escuro e download do currículo no idioma selecionado.

Os currículos são PDFs estáticos incluídos no repositório. O e-mail de contato é `renankor5@gmail.com`.

## Estrutura dos arquivos

```text
Portfolio/
├── .nojekyll
├── index.html
├── style.css
├── README.md
├── js/
│   └── main.js
└── assets/
    ├── curriculo.pdf       # currículo atualizado em português
    ├── resume-en.pdf       # currículo atualizado em inglês
    ├── foto.svg            # foto original
    ├── icon.svg            # ícone original, preservado
    ├── favicon.png         # ícone da versão atual
    └── ...                 # imagens originais dos projetos
```

Não é necessário instalar npm, React, dependências externas ou configurar um servidor de aplicação. O arquivo `.nojekyll` indica ao GitHub Pages que o projeto é servido como site estático.

## 1. Atualizar o repositório existente

O repositório original é [github.com/RenanKovachich/Portfolio](https://github.com/RenanKovachich/Portfolio). Esta versão foi preparada para manter o endereço original do GitHub Pages e a estrutura `style.css`, `js/main.js` e `assets/`.

### Opção A — Git pelo computador (recomendada)

Se você ainda não tem uma cópia local do repositório, abra o PowerShell em uma pasta de trabalho e execute:

```powershell
git clone https://github.com/RenanKovachich/Portfolio.git
cd Portfolio
git status
git branch --show-current
```

Se já tem o repositório clonado, entre na pasta existente e verifique se não há alterações pendentes. Faça backup de mudanças locais antes de continuar.

1. Extraia o ZIP `Portfolio_GitHub_Pages_Atualizado.zip` em uma pasta separada.
2. Copie **o conteúdo** da pasta extraída (incluindo `.nojekyll`, `index.html`, `style.css`, `README.md`, `js/` e `assets/`) para a raiz do repositório local. Aceite a substituição dos arquivos de mesmo nome.
3. Não apague a pasta oculta `.git` nem eventuais configurações do repositório.
4. O antigo `js/scrollreveal.min.js` não é mais necessário. Caso exista, remova-o.

> Atenção: o `index.html` deve ficar diretamente na raiz do repositório, e não dentro de uma subpasta criada pela extração do ZIP.

Confira as alterações e publique:

```powershell
git status
git add index.html style.css README.md .nojekyll js assets
git diff --cached --stat
git commit -m "Atualiza portfolio profissional bilingue e curriculos"
git push
```

O `git push` pressupõe que a branch local está associada à branch remota. Se estiver na branch `main` e ela ainda não tiver upstream, use `git push -u origin main`. A autenticação no GitHub pode ser solicitada.

### Opção B — Pelo navegador (sem Git local)

1. Faça login no GitHub e abra o repositório [Portfolio](https://github.com/RenanKovachich/Portfolio).
2. Selecione a branch já utilizada pelo GitHub Pages (normalmente `main`).
3. Extraia o ZIP no computador. Use **Add file → Upload files** e envie os arquivos e pastas mantidos no ZIP, preservando a estrutura original.
4. Confirme que o novo `index.html` está na raiz e que `js/main.js`, `assets/curriculo.pdf` e `assets/resume-en.pdf` estão nos respectivos diretórios.
5. Faça o commit das alterações. Se quiser limpar arquivos antigos, exclua `js/scrollreveal.min.js` usando a interface do GitHub.
6. Se o upload pelo navegador não preservar os diretórios ou omitir o arquivo `.nojekyll`, use a opção A ou crie o arquivo `.nojekyll` vazio diretamente na raiz do repositório.

O arquivo antigo `assets/curriculo.pdf` é substituído pela sua versão atual em português, preservando inclusive o endereço de download já existente. A versão em inglês fica em `assets/resume-en.pdf`.

## 2. Configuração do GitHub Pages

Não é necessário recriar a hospedagem se ela já funciona.

1. Acesse **Settings → Pages** no repositório.
2. Em **Build and deployment**, confirme que a fonte é **Deploy from a branch**, com a branch que recebeu os arquivos (normalmente `main`) e a pasta **/ (root)**.
3. Se já utiliza outra configuração válida, preserve-a; altere a origem somente se ela não corresponder à localização atual do `index.html`.
4. Aguarde o término do deployment. O andamento pode ser acompanhado pela aba **Actions**.
5. Acesse [o portfólio](https://renankovachich.github.io/Portfolio/) e, se necessário, atualize a página sem cache com **Ctrl + F5**.

## 3. Testar antes ou depois de publicar

Na raiz do repositório, abra `index.html` no navegador ou execute um servidor estático de desenvolvimento, caso tenha Python instalado:

```powershell
python -m http.server 8000
```

Acesse <http://localhost:8000>. Depois do teste, use **Ctrl + C** para encerrar o servidor.

### Checklist de publicação

- [ ] O portfólio tem a foto, o conteúdo e as experiências atualizadas.
- [ ] PT e EN traduzem a interface e mantêm a navegação funcional.
- [ ] Em português, o botão de currículo baixa `assets/curriculo.pdf`.
- [ ] Em inglês, o botão baixa `assets/resume-en.pdf`.
- [ ] Os PDFs são as versões revisadas e possuem os contatos corretos.
- [ ] Os modos claro e escuro funcionam.
- [ ] Os filtros de projetos e links externos funcionam.
- [ ] O e-mail de contato é `renankor5@gmail.com`; não há telefone nem WhatsApp.
- [ ] O layout se adapta ao celular e ao computador.

## 4. Como editar futuramente

| O que atualizar | Arquivo |
| --- | --- |
| Conteúdo em português, experiências e estrutura | `index.html` |
| Tradução em inglês, idiomas, tema e filtros | `js/main.js` |
| Cores, tipografia, espaçamentos e layout responsivo | `style.css` |
| Currículo em português | `assets/curriculo.pdf` |
| Currículo em inglês | `assets/resume-en.pdf` |
| Foto e imagens | `assets/` |

Ao atualizar os PDFs, preserve os nomes acima para que os links continuem funcionando. Ao alterar textos no site, atualize também a tradução correspondente em `js/main.js`. Faça um novo commit e push após cada revisão.

### Privacidade

O novo site não exibe telefone, não envia formulários automaticamente e não contém ferramentas de rastreamento próprias. O contato abre o aplicativo de e-mail do visitante. As preferências de idioma e tema são armazenadas apenas no navegador.

A atualização substitui o conteúdo publicado, mas não apaga os commits anteriores do histórico Git; dados antigos podem permanecer acessíveis se o histórico do repositório for público.

---

Desenvolvido por **Renan Kovachich de Oliveira Reis**.
