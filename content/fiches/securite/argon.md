---
mot: ARGON
titre: Argon2
niveau: 2
voir_aussi: [BCRYPT, SALT, HASH]
docs:
  - titre: RFC 9106 – Argon2
    url: https://www.rfc-editor.org/rfc/rfc9106
defis:
  - affirmation: "Argon2 est conçu pour être le plus rapide possible."
    reponse: faux
    explication: "Il est volontairement coûteux."
    phrase: "Argon2 ralentit les essais."
  - affirmation: "Argon2 permet de régler la mémoire consommée."
    reponse: vrai
    explication: "Cela gêne les attaques sur cartes graphiques."
    phrase: "Mémoire, temps et parallélisme se règlent."
---

## Définition

**Argon2** est une **fonction de hachage de mots de passe** coûteuse en temps et en mémoire. La variante **Argon2id** est celle recommandée en général.

## Analogie

Une serrure qui exige non seulement du temps mais aussi un grand établi : impossible d'en ouvrir des milliers à la fois.

## En pratique

```bash
# Paquet argon2 : id, 3 passes, 2^16 Kio de mémoire
echo -n 'mot-de-passe' | argon2 "$(openssl rand -hex 8)" -id -t 3 -m 16
```

## Pièges courants

- Baisser la mémoire au minimum pour gagner du temps.
- Utiliser SHA-256 à la place.

## À retenir

- Argon2 ralentit les essais.
- Mémoire, temps et parallélisme se règlent.
- Argon2id pour les mots de passe.
- Coût en temps et en mémoire, avec sel.
