# 🌐 Monitor de Status de Rede - Apache via Docker Compose

## Este projeto utiliza **Docker Compose** para executar um servidor web Apache (`httpd`) que hospeda um dashboard interativo de monitoramento de rede. O projeto foca em conceitos de **Infraestrutura como Código (IaC)**, conteinerização e resolução de problemas de rede local

## 🚀 Tecnologias Utilizadas

* **Infraestrutura:** Docker & Docker Compose
* **Servidor Web:** Apache HTTP Server (`httpd`)
* **Front-end:** HTML5, CSS3 e JavaScript

## 🛠️ Arquitetura e Redes

### O projeto foi configurado com os seguintes parâmetros técnicos

* **Mapeamento de Portas:** O host escuta na porta `8080` e encaminha o tráfego para a porta `80` interna do container.
* **Volumes:** Mapeamento do diretório local `./public-html` para `/usr/local/apache2/htdocs/`, permitindo desenvolvimento em tempo real.

## ⚠️ Troubleshooting (Lições Aprendidas)

Durante o desenvolvimento no macOS, enfrentamos e documentamos os seguintes desafios de infraestrutura:

### 1. Conflito de Resolução de Nomes (Localhost vs 127.0.0.1)

#### Em alguns sistemas, o `localhost` pode tentar resolver para IPv6 (`::1`), causando erro de conexão com o daemon do Docker

* **Solução:** Utilizar o IP de loopback IPv4 direto: `http://127.0.0.1:8080`.

### 2. Persistência de Cache do Navegador

O Chrome e outros navegadores modernos realizam um cache agressivo de arquivos CSS e JS. Mesmo alterando o código, a página pode parecer "quebrada" ou desatualizada.

* **Solução:** Utilizar o **Hard Refresh** através do atalho `Cmd + Shift + R` (Mac) ou `Ctrl + F5` (Windows/Linux) para forçar o download dos arquivos atualizados.

### 3. Conflito de Portas (AirPlay)

#### No macOS, o serviço de Receptor do AirPlay pode ocupar a porta `8080`

* **Solução:** Desativar o AirPlay Receiver nos Ajustes do Sistema ou alterar a porta no arquivo `docker-compose.yml`.

## 📋 Como Executar

1. Certifique-se de que o Docker Desktop está rodando.
2. No terminal, execute:

   ```bash
   docker-compose up -d
   ```

3. Acesse: <http://127.0.0.1:8080>
