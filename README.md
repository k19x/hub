<p align="center"><img src="docs/banner.svg" alt="Hub: um endereço e uma chave para todos os modelos do PC" width="100%"></p>

<p align="center">
  <a href="https://github.com/k19x/hub/releases/latest"><img src="https://img.shields.io/badge/vers%C3%A3o-0.11.0-238636?style=flat-square" alt="Versão 0.11.0"></a>
  <img src="https://img.shields.io/badge/Windows-64_bits-30363d?style=flat-square" alt="Windows 64 bits">
  <img src="https://img.shields.io/badge/Linux-x64-30363d?style=flat-square" alt="Linux x64">
  <img src="https://img.shields.io/badge/Android-8_ou_mais_novo-30363d?style=flat-square" alt="Android 8 ou mais novo">
</p>

# Hub

**Modelos de IA rodando no seu próprio computador, com um painel para conversar e um agente para trabalhar.**

O **Hub Web** liga os modelos do seu PC a um endereço e uma chave só. O **Hub Agente** usa esses modelos para ler, mudar e testar os arquivos de um projeto, pedindo a sua aprovação.

**[Conheça o Hub no site](https://k19x.github.io/hub/)**: como funciona, os programas em ação e o que o agente sabe fazer.

Este repositório tem os instaladores e as notas de cada versão.

## Baixar

| | Para quê | Com assistente | Instala direto |
|---|---|---|---|
| **Hub Web 1.2.0** | O hub e o painel, no PC que roda os modelos | [`.exe`](https://github.com/k19x/hub/releases/download/v0.11.0/Hub-Web-1.2.0-instalador.exe) (13 MB) | [`.msi`](https://github.com/k19x/hub/releases/download/v0.11.0/Hub-Web-1.2.0-instalador.msi) (11 MB) |
| **Hub Agente 0.11.0** | O agente, no PC em que você trabalha | [`.exe`](https://github.com/k19x/hub/releases/download/v0.11.0/Hub-Agente-0.11.0-instalador.exe) (108 MB) | [`.msi`](https://github.com/k19x/hub/releases/download/v0.11.0/Hub-Agente-0.11.0-instalador.msi) (113 MB) |

Escolha o `.exe` **ou** o `.msi`: o programa é o mesmo. A instalação é só para o seu usuário e não pede administrador.

**Outros sistemas:** Hub Agente 0.9.0 para [Linux](https://github.com/k19x/hub/releases/tag/v0.9.0) (AppImage) e app 0.5.0 para [Android](https://github.com/k19x/hub/releases/tag/v0.10.0) (APK).

## Telas

### Hub Agente

<table>
<tr>
<td width="50%"><a href="docs/hub-agente-inicio.png"><img src="docs/hub-agente-inicio.png" alt="Tela inicial do Hub Agente"></a><br><sub>Descreva a tarefa e escolha o modelo</sub></td>
<td width="50%"><a href="docs/hub-agente-aprovacao.png"><img src="docs/hub-agente-aprovacao.png" alt="Pedido de aprovação de um comando"></a><br><sub>O comando aparece inteiro antes de rodar</sub></td>
</tr>
<tr>
<td width="50%"><a href="docs/hub-agente-arquivo.png"><img src="docs/hub-agente-arquivo.png" alt="Diferença dos arquivos que o agente mudou"></a><br><sub>O que mudou em cada arquivo, ao lado da conversa</sub></td>
<td width="50%"><a href="docs/hub-agente-rastro.png"><img src="docs/hub-agente-rastro.png" alt="Rastro das ações do agente"></a><br><sub>O rastro mostra cada ação da tarefa</sub></td>
</tr>
</table>

### Hub Web

<table>
<tr>
<td width="50%"><a href="docs/hub-web-chat.png"><img src="docs/hub-web-chat.png" alt="Chat do Hub Web"></a><br><sub>Converse com os modelos do seu PC</sub></td>
<td width="50%"><a href="docs/hub-web-modelos.png"><img src="docs/hub-web-modelos.png" alt="Lista de modelos do Hub Web"></a><br><sub>Carregue, troque e baixe modelos</sub></td>
</tr>
<tr>
<td width="50%"><a href="docs/hub-web-ao-vivo.png"><img src="docs/hub-web-ao-vivo.png" alt="Tela Ao vivo do Hub Web"></a><br><sub>Veja o modelo trabalhar, ao vivo</sub></td>
<td width="50%"><a href="docs/hub-web-aparencia.png"><img src="docs/hub-web-aparencia.png" alt="Temas do Hub Web, no modo claro"></a><br><sub>13 temas, claro ou escuro</sub></td>
</tr>
</table>

<sub>Imagens com dados de demonstração.</sub>

## O que cada um faz

**Hub Web**
- **Uma API só** para todos os modelos, compatível com as da OpenAI e da Anthropic. Ele liga o modelo pedido e desliga o anterior.
- **Escolha pelo seu PC:** mostra processador, memória e placa de vídeo, lista os modelos do Hugging Face que cabem e baixa o escolhido.
- **Com ou sem placa de vídeo.** Sem placa, os modelos rodam no processador, mais devagar.
- **Imagens, vídeos e voz**, com programas à parte. As Configurações mostram o que falta instalar.

**Hub Agente**
- **Trabalha na pasta que você escolher:** lê, procura, edita arquivos e roda comandos.
- **Pede antes de agir.** Você vê a mudança ou o comando e decide: permitir, recusar ou permitir sempre. Dá para desfazer as mudanças em arquivos de uma tarefa.
- **Navegador embutido**, conectores MCP e skills no formato do Claude Code.
- **Leitura confortável:** 9 temas, claro ou escuro, e tamanho do texto ajustável.

## Começar

1. **Instale o Hub Web** no PC que vai rodar os modelos. O painel abre no navegador e a chave de acesso já vem copiada: cole com `Ctrl+V`.
2. **Escolha o motor.** Baixe o [llama.cpp](https://github.com/ggml-org/llama.cpp/releases) para o seu PC. No ícone do Hub Web, ao lado do relógio, clique com o botão direito em **Escolher o motor** e aponte o `llama-server.exe`.
3. **Baixe um modelo** em **Modelos > Baixar modelo**. A lista mostra o que cabe no seu PC.
4. **Instale o Hub Agente**, se quiser. Em **Ajustes > Hub**, informe o endereço `127.0.0.1:8088` e a chave, que está em **Copiar a chave de acesso**, no ícone do Hub Web.

## Usar pela API

Endereço para programas no padrão OpenAI: `http://127.0.0.1:8088/v1`

```bash
curl http://127.0.0.1:8088/v1/chat/completions \
  -H "Authorization: Bearer SUA_CHAVE" \
  -H "Content-Type: application/json" \
  -d '{"model": "NOME_DO_MODELO", "messages": [{"role": "user", "content": "Olá!"}]}'
```

Para programas no padrão Anthropic, use `http://127.0.0.1:8088` e a chave em `x-api-key`.

## Requisitos

| | Precisa de |
|---|---|
| **Hub Web** | Windows de 64 bits, um motor (llama.cpp) e espaço para os modelos, que costumam ter vários GB |
| **Hub Agente** | Windows de 64 bits, um Hub Web ligado, neste ou em outro PC, e o [PowerShell 7](https://github.com/PowerShell/PowerShell/releases) para rodar comandos |
| **Android** | Android 8 ou mais novo e o Tailscale no PC e no celular |

## Privacidade e segurança

- Os modelos rodam no seu PC. As conversas do Hub Agente vão para o hub que você informar.
- O agente usa a internet quando a tarefa usa o navegador, a pesquisa ou um conector.
- Instalado, o Hub Web atende só no próprio PC. Se você abrir para a rede local sem HTTPS, a chave e as conversas passam sem criptografia.
- Um comando aprovado roda com as permissões do seu usuário. Leia antes de permitir.

### O Windows mostrou um alerta?

Os instaladores ainda não têm assinatura digital, e o Windows pode avisar que o autor é desconhecido. Antes de abrir, confira se o arquivo é o mesmo publicado aqui:

```powershell
Get-FileHash .\Hub-Web-1.2.0-instalador.exe
```

O resultado deve ser igual ao SHA-256 nas [notas da versão](https://github.com/k19x/hub/releases/latest).

## Atualizar e desinstalar

Para atualizar, feche o programa e rode o instalador novo, do mesmo tipo que você usou antes. Para remover, use **Configurações > Aplicativos** do Windows. As conversas, os ajustes e a chave continuam no PC:

| | Pasta dos dados |
|---|---|
| **Hub Web** | `%LOCALAPPDATA%\Hub Web` |
| **Hub Agente** | `%APPDATA%\Hub Agente` |

## Versões

O que mudou em cada uma está no [histórico de versões](CHANGELOG.md), e os arquivos, em [Releases](https://github.com/k19x/hub/releases). Achou um problema? Conte em [Issues](https://github.com/k19x/hub/issues), com a versão e o que você estava fazendo, sem incluir a sua chave.

## Licença

O Hub é gratuito, em casa e no trabalho, e o código é fechado. Você pode passar os instaladores adiante sem mudar nada neles, mas não pode vender os programas nem distribuir versões modificadas. Eles vêm sem garantia. O texto completo está na [licença de uso](LICENSE.md), em português e inglês.
