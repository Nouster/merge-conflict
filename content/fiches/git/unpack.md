---
mot: "UNPACK"
titre: "git unpack-objects"
niveau: 3
voir_aussi: [PACKFILE, LOOSE]
docs:
  - titre: "Documentation Git – git unpack-objects"
    url: https://git-scm.com/docs/git-unpack-objects
defis:
  - affirmation: "`unpack-objects` compresse des objets."
    reponse: faux
    explication: "Il les extrait."
    phrase: "Attendre un effet sur des objets déjà présents."
  - affirmation: "Les petits fetch s'en servent."
    reponse: vrai
    explication: "Il recrée des objets isolés."
    phrase: "Il recrée des objets isolés."
---

## Définition

**`git unpack-objects`** **éclate un paquet** en objets isolés.

## Analogie

Déballer une palette carton par carton.

## En pratique

```bash
git unpack-objects < pack.pack
```

## Pièges courants

- Attendre un effet sur des objets déjà présents.
- Éclater un énorme paquet.

## À retenir

- Il recrée des objets isolés.
- Il lit le paquet sur l'entrée standard.
