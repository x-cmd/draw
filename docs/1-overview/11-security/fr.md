---
x-title: 'Où se situent les défenses — données, URL et requêtes sortantes'
x-desc: 'draw place tout le graphique dans l''URL : l''URL est donc le contenu. Les défenses ne consistent pas à « bloquer des attaques », mais à surveiller trois endroits : là où des chaînes sont insérées dans le HTML, là où une URL atteint la navigation, et là où nous récupérons une ressource pour le compte de l''utilisateur. Cette page recense le travail déjà fait et en tire une liste de contrôle à suivre à chaque nouvelle sortie.'
x-sidebar: 'Où se situent les défenses'
x-keywords: 'sécurité, défense, xss, ssrf, échappement, encodage, csp, referrer, confidentialité, draw, x-cmd/draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Où se situent les défenses — données, URL et requêtes sortantes'
      inLanguage: 'fr'
      about: 'Où x-cmd/draw concentre son effort de sécurité : insertion dans le HTML, URL atteignant la navigation et requêtes sortantes pour le compte de l''utilisateur'
---

# Où se situent les défenses — données, URL et requêtes sortantes

---

## 0. La seule chose à retenir : **l'URL, c'est la donnée**

Un lien draw porte **tout le graphique** (`?d=<le JSON complet du graphique>` / `?tpl=<modèle>&d=<votre modification>`)
⇒ **le lien est le contenu** ⇒ et cela a des conséquences :

| Conséquence | Ce que nous faisons |
|---|---|
| Envoyer le lien, c'est envoyer le contenu | Tout ce qui sort est **encodé en pourcentage** (hub#239) — la forme lisible reste dans l'éditeur, pour un humain |
| Un script tiers présent sur la page peut lire tout le graphique | **Aucun script tiers sur les pages dont l'URL porte des données** (les publicités comptent ⇒ pas de publicité sur les pages de l'éditeur) |
| Un lien qui atterrit dans un journal ou une ligne d'analytique, c'est du contenu dans le système de quelqu'un d'autre | La télémétrie et les journaux d'erreurs enregistrent **le chemin et la catégorie, jamais la requête** |

Tout ce qui suit découle de ce seul fait.

## 1. Là où des chaînes sont insérées dans le HTML

Les pages sont assemblées par concaténation de chaînes (`views/*.html` contient les emplacements, le côté TypeScript les remplit)
⇒ **un emplacement non échappé est une injection**.

**La règle : tout ce que l'utilisateur nous donne passe par `esc()` avant d'atteindre le HTML.**

- Un seul échappeur, sûr aussi bien en contexte texte qu'en contexte attribut : `&` `<` `>` `"` `'`
- Les attributs sont toujours entre guillemets doubles, ils ne peuvent donc pas être refermés
- « Fourni par l'utilisateur » recouvre : titres, sous-titres, noms de séries, noms de catégories, valeurs, commandes de terminal, texte d'annotation, noms de légende — **tout ce qui peut arriver dans une URL**

**Les failles déjà rencontrées** (toutes consignées dans [hub#244](https://github.com/x-cmd-hub/draw/issues/244)) :

- La page du terminal insérait la requête brute dans `value="…"` ⇒ un seul `"` fermait l'attribut et y attachait un gestionnaire d'événement
- La page d'annotation insérait un blob JSON dans un `<div>` ⇒ le JSON n'échappe **pas** `<` ni `/` ⇒ `</div><script>` fermait le div
- Les **noms de séries / noms de catégories / valeurs** de l'éditeur de graphiques allaient dans `innerHTML` sans échappement
- Les champs `start` / `end` de la carte gantt avaient été oubliés alors que tous les autres champs de la même fonction étaient échappés

⇒ **La leçon** : quand l'échappement se fait au point d'appel, c'est le prochain emplacement qu'on oublie
⇒ donc **ajouter un emplacement, c'est une revue de sécurité** (la liste de contrôle est à la section 8).

## 2. Là où une URL atteint la navigation

Une adresse fournie par l'utilisateur finit dans `href` / `src` / `location` / `window.open`
⇒ **la règle : seuls `http:` et `https:` sont autorisés.**

- `javascript:` / `data:` / `vbscript:` sont refusés
  (`new URL('javascript:alert(1)')` les *accepte* ⇒ ne pas vérifier, c'est ne pas se défendre)
- Vérifié une fois côté serveur, puis de nouveau dans le navigateur avant d'arriver dans un `href` ⇒ défense en profondeur

**Et le point plus profond** : tout script tiers présent sur la page peut lire `location.href` — l'URL entière
⇒ **aucun script tiers sur les pages dont l'URL porte des données** (bien plus fort qu'une politique de referrer).

## 3. Là où nous récupérons une ressource pour le compte de l'utilisateur

Certains points d'accès récupèrent un fichier pour l'utilisateur (`?src=<un lien vers un fichier>`) ⇒ c'est **une requête que nous faisons à sa place**
⇒ **la règle : liste d'autorisation de protocoles + contrôle de plage d'adresses + nouveau contrôle à chaque saut + délai d'expiration + plafond de taille.**

| Barrière | Comment |
|---|---|
| Protocole | `http:` / `https:` uniquement ⇒ `file:` `gopher:` `data:` `javascript:` ne vont jamais jusque-là |
| Adresse | Jugée **par plage d'adresses**, pas par préfixe de chaîne ⇒ `10.` `127.` `172.16/12` `192.168/16` `169.254/16` `100.64/10` `0.0.0.0/8`, IPv6 `::1` `fc00::/7` `fe80::/10`, et IPv6 mappé sur IPv4 |
| Redirections | **Non suivies automatiquement** ⇒ nous les suivons nous-mêmes ⇒ **chaque saut est revérifié** ⇒ une URL publique qui redirige en 302 vers `169.254.169.254` est quand même refusée |
| Durée | Un délai d'expiration ⇒ un amont lent ne peut pas bloquer la page |
| Taille | Le corps récupéré est plafonné ⇒ 1 Mo |

Cette implémentation vit dans la **bibliothèque**, si bien que le Worker du site et la couche HTTP de la bibliothèque partagent **une seule** copie.

## 4. Barrières sur la taille et la forme

Le rendu est le travail coûteux ⇒ il a des barrières :

| Barrière | Exemple |
|---|---|
| Longueur des paramètres | `?d=` 16000 caractères · `?m=` (mermaid) 6000 · QR 1000 · spécification récupérée 1 Mo · corps de requête 64 Ko |
| Taille du canevas | Bornée à 200–1600 × 140–1200 ⇒ impossible de s'en servir comme amplificateur |
| Durée | Les requêtes sortantes expirent |

## 5. Mise en cache

Une erreur de cache, c'est **montrer le graphique d'une personne à une autre**, donc :

- **La clé de cache contient toute la requête** ⇒ deux `?d=` différents ne se mélangent jamais
- **Adressage par contenu et contrôle d'intégrité** ⇒ une archive altérée ne correspond plus à son empreinte ⇒ refusée
- **La mise en cache négative est explicitement désactivée** ⇒ un mauvais hash ne peut pas être « chauffé », un raté de limitation de débit ne peut pas être figé
- **Les réponses authentifiées n'entrent jamais dans un cache public** ⇒ `no-store` + `Vary: Authorization`

## 6. Authentification et confidentialité

| | Ce que nous faisons |
|---|---|
| Authentification | **Entièrement déléguée à hub** ⇒ pas de comparaison de mot de passe locale, pas de secret codé en dur |
| Cookies | **Aucun** ⇒ pas de fixation de session, pas besoin de jeton CSRF |
| Télémétrie | Uniquement la **catégorie** (page/rendu/PNG/type de graphique) et le code de statut ⇒ ni requête, ni IP, ni user-agent, ni cookie |
| Journaux d'erreurs | La pile va dans le journal du serveur ; le client ne reçoit que `internal error (ref <rid>)` ⇒ ni pile, ni chemins internes ⇒ et **la requête n'est pas journalisée** |
| Tiers | Aucun script tiers sur les pages porteuses de données ; le `Referer` du script publicitaire est `no-referrer` ⇒ même le chemin n'est pas envoyé |

## 7. En-têtes de réponse (ce dont une CSP aurait d'abord besoin)

**Le site n'a aujourd'hui ni CSP, ni `nosniff`, ni `X-Frame-Options`** — non par oubli, mais parce qu'une CSP **n'est pas encore possible** :

1. L'éditeur de graphiques contient **5 appels à `new Function`** (ils exécutent **les sources de fonctions statiques de la bibliothèque** livrées par le serveur — pas des données utilisateur).
   ⇒ **Dès qu'un paramètre d'URL peut atteindre cet îlot de données, c'est une RCE côté client** ⇒ il faut d'abord les importer directement.
2. **Deux blocs `<script>` en ligne** (une IIFE fixe et la source d'une fonction compilée) ⇒ à déplacer dans un fichier, ou à protéger par nonce/hash.
3. Les scripts tiers (Scalar depuis un CDN, le script de statistiques) ont besoin de **SRI**.

⇒ Bonne nouvelle : il n'y a **aucun gestionnaire d'événement en attribut HTML** nulle part ⇒ `script-src` n'a pas besoin de `unsafe-inline` pour eux.

⇒ Ordre : ① supprimer les appels à `new Function` ② externaliser les scripts en ligne ③ puis la CSP ④ puis `nosniff` / `Referrer-Policy` / `X-Frame-Options` / `Permissions-Policy`.

## 8. Six questions à se poser avant d'ajouter une sortie

C'est la partie de cette page faite pour être utilisée.

1. **Cette valeur est-elle fournie par l'utilisateur ?** ⇒ échappée avant d'atteindre le HTML ? schéma vérifié avant d'atteindre `href`/`src` ?
2. **L'URL de cette page porte-t-elle des données ?** ⇒ si oui, **aucun script tiers** (publicités comprises).
3. **Cette adresse est-elle fournie par l'utilisateur ?** ⇒ la récupérons-nous pour lui ? ⇒ protocole / plage d'adresses / chaque saut vérifiés ?
4. **Cette valeur a-t-elle un plafond ?** ⇒ longueur, nombre, profondeur, délai d'expiration.
5. **Cette réponse sera-t-elle mise en cache ?** ⇒ la clé de cache porte-t-elle la différence ? ⇒ si elle porte des données, elle ne doit pas entrer dans un cache public.
6. **Atterrira-t-elle dans un journal ou dans l'analytique ?** ⇒ si elle porte une requête, c'est écrire le contenu de l'utilisateur dans le système de quelqu'un d'autre ⇒ ne le faites pas.

⇒ En cas de doute, ouvrez la liste de contrôle de [hub#244](https://github.com/x-cmd-hub/draw/issues/244)
⇒ Vous avez trouvé une faille ? Consignez-la dans une issue (avec une **reproduction** et une **mesure**) ⇒ corrigez-la dans la **couche partagée**
(une fois dans la bibliothèque, le site et la CLI en profitent tous les deux).

---

Voir aussi : [URL lisibles](10-readable-urls/en.md) · [Modèles de graphiques et remplacement de paramètres](09-chart-templates/en.md) · [L'héberger soi-même](05-self-hosting/en.md)
