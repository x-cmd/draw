---
x-title: Código QR — URL / Wi-Fi / cartão de contato
x-desc: 'Referência rápida do x-cmd/draw para `type=qr`. Gere códigos QR de URL, Wi-Fi, vCard ou qualquer texto. Parâmetros: `data=` conteúdo (URL, texto, Wi-Fi ou vCard), `size=` tamanho do módulo em pixels, `ec=` nível de correção de erro (L/M/Q/H).'
x-sidebar: código QR
x-keywords: código QR, qr, draw, svg, qr de wifi, qr de vcard
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'código QR do draw'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw QR code'
---

# Código QR — URL / Wi-Fi / cartão de contato

## Exemplos (o que se vê é o que a URL devolve; clique para explorar)

**URL**

```text
https://x-cmd.com/draw?type=qr&d=https://github.com/x-cmd/draw&title=scan%20me
```

[![URL](https://x-cmd.com/draw?type=qr&d=https://github.com/x-cmd/draw&title=scan%20me)](https://x-cmd.com/draw/explore?type=qr&d=https://github.com/x-cmd/draw&title=scan%20me)

**Configuração de Wi-Fi**

```text
https://x-cmd.com/draw?type=qr&d=WIFI:S:MyWiFi;T:WPA;P:password123;;&title=wifi
```

[![Configuração de Wi-Fi](https://x-cmd.com/draw?type=qr&d=WIFI:S:MyWiFi;T:WPA;P:password123;;&title=wifi)](https://x-cmd.com/draw/explore?type=qr&d=WIFI:S:MyWiFi;T:WPA;P:password123;;&title=wifi)

**Contato vCard**

```text
https://x-cmd.com/draw?type=qr&d=BEGIN:VCARD%0AVERSION:3.0%0AFN:Alice%0AORG:x-cmd%0AEND:VCARD&title=contact
```

[![Contato vCard](https://x-cmd.com/draw?type=qr&d=BEGIN:VCARD%0AVERSION:3.0%0AFN:Alice%0AORG:x-cmd%0AEND:VCARD&title=contact)](https://x-cmd.com/draw/explore?type=qr&d=BEGIN:VCARD%0AVERSION:3.0%0AFN:Alice%0AORG:x-cmd%0AEND:VCARD&title=contact)

**Texto simples**

```text
https://x-cmd.com/draw?type=qr&d=Hello%20from%20x-cmd&title=hello
```

[![Texto simples](https://x-cmd.com/draw?type=qr&d=Hello%20from%20x-cmd&title=hello)](https://x-cmd.com/draw/explore?type=qr&d=Hello%20from%20x-cmd&title=hello)

**Cores (fg/bg + legendas)**

```text
https://x-cmd.com/draw?type=qr&d=https://x-cmd.com&fg=%236366f1&bg=%230f0f12&title=x-cmd&unit=docs
```

[![Cores (fg/bg + legendas)](https://x-cmd.com/draw?type=qr&d=https://x-cmd.com&fg=%236366f1&bg=%230f0f12&title=x-cmd&unit=docs)](https://x-cmd.com/draw/explore?type=qr&d=https://x-cmd.com&fg=%236366f1&bg=%230f0f12&title=x-cmd&unit=docs)

Gere códigos QR para qualquer conteúdo (URL, texto, configuração de Wi-Fi, vCard). O SVG devolvido fica pronto para imprimir e incorporar.

---

## Parâmetros

| parâmetro | significado | padrão |
| --- | --- | --- |
| `data=` | conteúdo (obrigatório) | — |
| `size=` | tamanho do módulo QR em pixels | — |
| `ec=` | correção de erro L/M/Q/H | M |

A correção de erro é quanto do QR pode ser danificado e ainda ser lido: L ~7% / M ~15% / Q ~25% / H ~30%.

---



---


## Formatos de conteúdo

### URL
Direto: `data=https://...`

### WiFi
```
WIFI:S:<SSID>;T:<WPA|WEP|>;H:<true|false|>;P:<password>;;
```

### vCard
Formato vCard completo (codifique as quebras de linha na URL como `\n%0A`).

---

## Pegadinhas

- **Comprimento do conteúdo**: no máximo ~2953 bytes (versão 40 + EC baixo); chinês codificado na URL conta 3 bytes por caractere
- **`data=` tem de ir codificado na URL**: sobretudo `:` `;` `#` `%`
- **QR de tema escuro**: o padrão é código escuro em fundo claro; `invert=1` inverte (serve para fundos escuros)
- **Logotipo embutido**: o motor de QR trata o centro do SVG como "área de logotipo" automaticamente; nível de EC H
