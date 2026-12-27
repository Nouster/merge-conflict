---
mot: CBC
titre: Mode CBC
niveau: 2
voir_aussi: [IV, GCM, PADDING]
docs:
  - titre: NIST – SP 800-38A
    url: https://csrc.nist.gov/pubs/sp/800/38/a/final
defis:
  - affirmation: "CBC détecte à lui seul toute modification du message."
    reponse: faux
    explication: "Il ne fournit aucune intégrité."
    phrase: "CBC doit être complété par un MAC."
  - affirmation: "CBC chaîne chaque bloc au bloc chiffré précédent."
    reponse: vrai
    explication: "C'est le principe du mode."
    phrase: "En CBC, les blocs dépendent les uns des autres."
---

## Définition

**CBC** est un **mode de chiffrement par blocs** où chaque bloc clair est combiné au bloc chiffré précédent, et le premier à un IV. Il cache les répétitions mais n'authentifie rien.

## Analogie

Une file de dominos : chaque pièce dépend de celle d'avant.

## En pratique

```bash
openssl enc -aes-256-cbc -pbkdf2 -salt -in secret.txt -out secret.bin
# Pas d'intégrité : préférer un mode authentifié dans une application
```

## Pièges courants

- IV fixe ou prévisible.
- Messages d'erreur distincts pour un mauvais remplissage (padding oracle).

## À retenir

- CBC doit être complété par un MAC.
- En CBC, les blocs dépendent les uns des autres.
- Chaînage des blocs, IV imprévisible.
- Préférer GCM.
