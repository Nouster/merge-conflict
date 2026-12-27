---
mot: RAINBOW
titre: Table arc-en-ciel
niveau: 2
voir_aussi: [SALT, HASH, BCRYPT]
docs:
  - titre: OWASP – Password Storage
    url: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
defis:
  - affirmation: "Le sel n'a aucun effet sur les tables arc-en-ciel."
    reponse: faux
    explication: "Un sel différent par compte oblige à refaire la table pour chacun."
    phrase: "Un sel unique rend les tables précalculées inutiles."
  - affirmation: "Une table arc-en-ciel échange de l'espace disque contre du temps."
    reponse: vrai
    explication: "Le calcul est fait une fois, puis réutilisé."
    phrase: "La table arc-en-ciel précalcule pour aller vite ensuite."
---

## Définition

Une **table arc-en-ciel** (rainbow table) est une structure **précalculée** qui permet de retrouver un mot de passe à partir de son empreinte, sans tout recalculer. Elle ne fonctionne que si deux mots de passe identiques donnent la même empreinte.

## Analogie

Un annuaire inversé préparé à l'avance. Si chaque abonné avait un numéro dans son propre code secret, l'annuaire ne servirait à rien.

## En pratique

```bash
# Sans sel : la même entrée donne toujours la même empreinte
printf 'azerty' | sha256sum
# Avec un sel propre au compte, l'empreinte change
printf 'x7Qp9azerty' | sha256sum
```

## Pièges courants

- Croire qu'un sel doit être secret : il est stocké à côté de l'empreinte.
- Saler un hachage rapide et s'arrêter là : la force brute reste possible.

## À retenir

- Un sel unique rend les tables précalculées inutiles.
- La table arc-en-ciel précalcule pour aller vite ensuite.
- Le sel rend le précalcul inutile.
- Pour les mots de passe : bcrypt ou Argon2, qui salent eux-mêmes.
