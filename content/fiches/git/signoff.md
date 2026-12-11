---
mot: SIGNOFF
titre: Signed-off-by
niveau: 3
voir_aussi: [TRAILER, SIGNATURE, MESSAGE, AUTEUR]
docs:
  - titre: Developer Certificate of Origin
    url: https://developercertificate.org/
defis:
  - affirmation: "`Signed-off-by` signe cryptographiquement le commit."
    reponse: faux
    explication: "C'est seulement une ligne dans le message : une attestation, pas une signature."
    phrase: "La confondre avec une signature GPG : elle ne prouve pas l'identité."
  - affirmation: "`git commit -s` ajoute la ligne `Signed-off-by`."
    reponse: vrai
    explication: "Avec ton nom et ton e-mail réglés dans la configuration."
    phrase: "`git commit -s`."
---

## Définition

**`Signed-off-by`** est une **ligne de message** (`git commit -s`) par laquelle l'auteur **atteste qu'il a le droit** de proposer ce code (*Developer Certificate of Origin*). Certains projets, comme le noyau Linux, l'**exigent**.

## Analogie

Une déclaration sur l'honneur au bas d'un formulaire.

## En pratique

```bash
git commit -s -m "Corrige le calcul de la TVA"
git log -1
# Corrige le calcul de la TVA
#
# Signed-off-by: Ada Lovelace <ada@exemple.fr>
```

## Pièges courants

- La confondre avec une signature GPG : elle ne prouve pas l'identité.
- L'oublier sur un projet qui l'exige : la PR est refusée.

## À retenir

- Attestation, pas cryptographie.
- `git commit -s`.
