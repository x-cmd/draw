---
x-title: Terminal — une session de ligne de commande, dessinée comme une fenêtre macOS
x-desc: 'Terminal de x-cmd/draw (`/draw/tty`) : une ligne de commande et sa sortie, dessinées comme une fenêtre façon Apple (feux et barre de titre), avec les séquences ANSI rendues en couleurs. Paramètres : `cmd=` (un mini-shell intégré l''exécute vraiment), `out=` (sortie ANSI brute), `cols=`/`rows=`, `title=`, `theme=`.'
x-sidebar: terminal
x-keywords: capture de terminal, tty, ANSI, draw, svg, image de README, ligne de commande, cli
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'terminal de draw'
      inLanguage: 'fr'
      about: 'x-cmd/draw 03-terminal'
---

# Terminal — une session de ligne de commande, dessinée comme une fenêtre macOS

Le vieux problème de coller une « capture de terminal » dans un README : les
bitmaps vieillissent, il faut reprendre la photo à chaque changement de thème,
et rien n'est éditable. `/draw/tty` **dessine une session de ligne de commande
en SVG** : une fenêtre arrondie avec les feux rouge, jaune et vert et une barre
de titre, en dessous une ligne de commande (avec l'invite `$` et un curseur),
puis la sortie — et les **séquences ANSI de la sortie redeviennent des
couleurs** (gras, atténué, 256 couleurs et couleur vraie, tout est reconnu).

Donnez `out=` et votre sortie est utilisée telle quelle ; omettez-le et un
**mini-shell intégré exécute vraiment la commande** : `help` pour le mode
d'emploi, `echo` pour l'écho, `clear` pour effacer (dans une image statique,
c'est une ligne de commentaire) et
`draw <kind> --labels A,B --values 1,2` pour tracer des données en art Unicode.
Les commandes inconnues reçoivent la vieille règle : `command not found: xxx`
— et c'est aussi une image tout à fait valable.

## Paramètres

| paramètre | sens | défaut |
|---|---|---|
| `cmd=` | la ligne de commande (la ligne dans la fenêtre) | — |
| `out=` | la sortie (peut porter des séquences ANSI) ; si elle est donnée, le mini-shell est sauté | le mini-shell exécute `cmd=` |
| `cols=` | largeur de la fenêtre en colonnes de caractères (20–200) | 72 |
| `rows=` | hauteur de la fenêtre en lignes (1–200 ; le surplus est coupé) | 24 |
| `title=` | texte de la barre de titre | la commande elle-même |
| `theme=` | `dark` / `light` | dark |

## Exemples

### Un graphique dans le shell

```text
https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58
```

[![Terminal · graphique dans un shell](https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)

Le mini-shell connaît six sortes de graphiques —
`bar hbar pie line area gauge` — la même image change donc quand
`--labels`/`--values` changent.

### Le mini-shell se décrit lui-même

```text
https://x-cmd.com/draw/tty?cmd=help&cols=58
```

[![Fenêtre de terminal · help](https://x-cmd.com/draw/tty?cmd=help&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=help&cols=58)

### Votre propre sortie, ANSI et barre de titre

Avec `out=` vous passez la sortie brute (encodez-la dans l'URL : saut de ligne
`%0A`, ESC `%1B`) et les séquences ANSI reviennent en couleurs — la bonne façon
de coller des journaux de CI et des exécutions de tests :

```text
https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12
```

[![Terminal · sortie de CI](https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)](https://x-cmd.com/draw/explore/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)

`title=` change la barre de titre (à défaut, la commande est utilisée) ;
`rows=12` réduit la fenêtre à douze lignes.

## Limites

- **Le mini-shell ne fait que peu de choses** : `help` / `echo` / `clear` /
  `draw …`. Pour une vraie sortie, passez l'impression réelle de la commande
  via `out=`.
- **`rows=` tronque.** Le surplus est coupé par le bas — pour une capture
  complète, augmentez `rows=` ou taillez la sortie.
- **Les caractères larges d'Asie orientale comptent pour deux colonnes**, et
  les lignes reviennent à la ligne sur une espace quand c'est possible (sinon
  une coupure dure) — la sortie CJK reste alignée.
- **`out=` doit être encodé.** `%` lui-même est `%25`, le saut de ligne `%0A`,
  ESC `%1B` ; les caractères de contrôle bruts ne survivent pas à une URL.

## En quoi il diffère des autres sortes

Toute autre sorte dessine des **données** ; le terminal dessine une
**session** — pas un graphique statistique, mais la preuve d'une commande. Son
compagnon est la page interactive
[/draw/explore/tty](https://x-cmd.com/draw/explore/tty) : la fenêtre à gauche,
la commande et la sortie éditables à droite, et l'URL de l'image à copier une
fois que c'est bon.

Davantage dans la galerie : [/draw/demo/info](https://x-cmd.com/draw/demo/info).
