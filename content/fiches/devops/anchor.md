---
mot: ANCHOR
titre: "Ancre YAML"
niveau: 1
voir_aussi: [BOOLEAN, INDENT, PATHS]
docs:
  - titre: "GitLab Docs – Ancre YAML"
    url: https://docs.gitlab.com/ci/yaml/yaml_optimization/
defis:
  - affirmation: "En YAML, `*nom` réutilise un bloc nommé par `&nom`."
    reponse: vrai
    explication: "Elle évite les copier-coller."
    phrase: "`&` définit, `*` réutilise."
  - affirmation: "Une ancre YAML peut être réutilisée depuis un autre fichier."
    reponse: faux
    explication: "Trop de renvois rendent le fichier difficile à lire."
    phrase: "L'ancre ne traverse pas les fichiers : elle vit dans un seul document."
---

## Définition

Une **ancre** nomme un bloc YAML pour le réutiliser ailleurs. Elle évite les copier-coller.

## Analogie

Un renvoi « voir page 3 » au lieu de recopier la page.

## En pratique

```yaml
base: &base
  image: node:22
test:
  <<: *base   # réutilise le bloc
```

## Pièges courants

- L'ancre ne traverse pas les fichiers : elle vit dans un seul document.
- Trop de renvois rendent le fichier difficile à lire.

## À retenir

- `&` définit, `*` réutilise.
- Elle évite les répétitions.
