# Cleatine PWA

Aplicativo web instalável (PWA) com interface de demonstração para iPhone.

## O que funciona
- Interface responsiva para iPhone.
- Sequência animada de logs e barra de progresso.
- Botões Respring e Open Sileo com explicações.
- Instalação na Tela de Início e cache offline após a primeira visita.

## Limite importante
Este projeto é uma simulação visual. Um PWA no iPhone não consegue explorar o kernel, instalar Sileo, fazer jailbreak ou executar respring.

## Publicar
Hospede o conteúdo desta pasta em um serviço HTTPS que aceite arquivos estáticos. Não abra o `index.html` diretamente como arquivo: o manifesto e o service worker precisam de um servidor HTTPS (ou localhost).

## Instalar no iPhone
1. Abra o endereço HTTPS no Safari.
2. Toque em Compartilhar.
3. Escolha **Adicionar à Tela de Início**.
4. Toque em **Adicionar**.

O ícone e o nome Cleatine aparecerão na Tela de Início.
