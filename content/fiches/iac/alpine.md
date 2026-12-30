---
mot: ALPINE
titre: Alpine Linux
niveau: 2
voir_aussi: [APT, BAKE]
docs:
  - titre: Wiki Alpine – apk
    url: https://wiki.alpinelinux.org/wiki/Alpine_Package_Keeper
defis:
  - affirmation: "Alpine installe ses paquets avec `apt`."
    reponse: faux
    explication: "Son outil est `apk`."
    phrase: "Y taper `apt-get` : Alpine utilise `apk`."
  - affirmation: "Alpine est appréciée pour sa petite taille."
    reponse: vrai
    explication: "Ses images sont légères."
    phrase: "Petite distribution, paquets avec `apk`."
---

## Définition

**Alpine** est une distribution Linux **très légère**, avec son gestionnaire de paquets `apk`. Sa petite taille en fait une base appréciée pour les conteneurs.

## Analogie

Un sac de randonnée minimaliste : léger, mais il faut ajouter ce qui manque.

## En pratique

```dockerfile
FROM alpine:3
RUN apk add --no-cache curl   # apk, pas apt
```

## Pièges courants

- Y taper `apt-get` : Alpine utilise `apk`.
- Croire que tout binaire Linux y tourne : elle utilise musl, pas glibc.

## À retenir

- Petite distribution, paquets avec `apk`.
- musl à la place de glibc.
