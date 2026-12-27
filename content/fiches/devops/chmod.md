---
mot: CHMOD
titre: "chmod"
niveau: 2
voir_aussi: [USER, EXPOSE, ADD]
docs:
  - titre: "Manuel GNU – chmod"
    url: https://www.gnu.org/software/coreutils/manual/coreutils.html#chmod-invocation
defis:
  - affirmation: "`chmod +x` rend un script exécutable."
    reponse: vrai
    explication: "**chmod** change les droits de lecture, d'écriture et d'exécution d'un fichier."
    phrase: "Droits d'un fichier."
  - affirmation: "`chmod 777` est la bonne pratique."
    reponse: faux
    explication: "Un script non exécutable fait échouer le démarrage."
    phrase: "`chmod 777` n'est pas une solution : il ouvre tout à tous."
---

## Définition

**chmod** change les droits de lecture, d'écriture et d'exécution d'un fichier.

## Analogie

Donner ou retirer des clés.

## En pratique

```bash
chmod +x entrypoint.sh   # rend exécutable
```

## Pièges courants

- `chmod 777` n'est pas une solution : il ouvre tout à tous.
- Un script non exécutable fait échouer le démarrage.

## À retenir

- Droits d'un fichier.
- Le moins possible.
