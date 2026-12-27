---
mot: OPTIMISTIC
titre: OPTIMISTIC
niveau: 3
voir_aussi: ["LOCK", "CONCURRENCY", "VERSION"]
docs:
  - titre: "Wikipédia – Optimistic concurrency control"
    url: https://en.wikipedia.org/wiki/Optimistic_concurrency_control
defis:
  - affirmation: "Le verrouillage optimiste pose un verrou sur la ligne dès la lecture."
    reponse: faux
    explication: "Il ne verrouille rien à la lecture : le contrôle se fait à l'écriture."
    phrase: "Il ne verrouille rien à la lecture."
  - affirmation: "Si `UPDATE` ne modifie aucune ligne, un autre processus a probablement changé la ligne."
    reponse: vrai
    explication: "On relit la donnée et on recommence."
    phrase: "0 ligne modifiée veut dire conflit."
---

## Définition

Le **verrouillage optimiste** **ne verrouille rien** à la lecture : il ajoute une **colonne de version** et n'écrit que si elle n'a pas changé. **0 ligne modifiée** veut dire qu'un conflit a eu lieu.

## Analogie

Un contrat relu avant signature : si une clause a changé entre-temps, on ne signe pas l'ancienne version.

## En pratique

```text
-- lecture : qte = 9, v = 4
UPDATE stock SET qte = 8, v = 5
WHERE id = 1 AND v = 4;   -- 0 ligne modifiée : conflit, on relit et on recommence
```

## Pièges courants

- Ne pas vérifier le nombre de lignes modifiées : 0 veut dire conflit, pas succès.
- L'utiliser quand les conflits sont fréquents : il faut alors rejouer souvent ; le verrouillage pessimiste est plus adapté.

## À retenir

- Il ne verrouille rien à la lecture.
- 0 ligne modifiée veut dire conflit.
- Pas de verrou à la lecture.
- Vérifier la version à l'écriture.
