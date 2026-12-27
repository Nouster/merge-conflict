---
mot: "LINK"
titre: "Lien symbolique"
niveau: 3
voir_aussi: [SYMLINK, ATTRIBUTES]
docs:
  - titre: "Documentation Git – Lien symbolique"
    url: https://git-scm.com/docs/git-config
defis:
  - affirmation: "Git enregistre le contenu du fichier visé par un lien."
    reponse: faux
    explication: "Il enregistre le chemin."
    phrase: "Versionner un lien vers un chemin propre à ta machine."
  - affirmation: "Windows demande un réglage."
    reponse: vrai
    explication: "Git garde le chemin visé."
    phrase: "Git garde le chemin visé."
---

## Définition

Un **lien** symbolique est **stocké comme le chemin** qu'il désigne.

## Analogie

Un raccourci de bureau.

## En pratique

```bash
git ls-files -s | grep ^120000
```

## Pièges courants

- Versionner un lien vers un chemin propre à ta machine.
- Croire que la cible est copiée.

## À retenir

- Git garde le chemin visé.
- Le mode 120000 le signale.
