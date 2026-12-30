---
mot: "HASHOBJECT"
titre: "git hash-object"
niveau: 3
voir_aussi: [ODB, WRITETREE]
docs:
  - titre: "Documentation Git – git hash-object"
    url: https://git-scm.com/docs/hash-object
defis:
  - affirmation: "Deux fichiers identiques donnent deux identifiants."
    reponse: faux
    explication: "Ils en donnent un seul."
    phrase: "Croire que le nom du fichier entre dans le calcul."
  - affirmation: "Le type entre dans le calcul."
    reponse: vrai
    explication: "Même contenu, même identifiant."
    phrase: "Même contenu, même identifiant."
---

## Définition

**`git hash-object`** calcule l'**identifiant d'un contenu** et peut le stocker.

## Analogie

Prendre l'empreinte digitale d'un document.

## En pratique

```bash
echo test | git hash-object --stdin
git hash-object -w notes.txt
```

## Pièges courants

- Croire que le nom du fichier entre dans le calcul.
- Oublier `-w` et chercher l'objet ensuite.

## À retenir

- Même contenu, même identifiant.
- `-w` écrit l'objet.
