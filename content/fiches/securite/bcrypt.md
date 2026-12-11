---
mot: BCRYPT
titre: bcrypt
niveau: 2
voir_aussi: [BRUTEFORCE, CVE]
docs:
  - titre: OWASP – Password Storage Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
defis:
  - affirmation: "Pour hacher des mots de passe, SHA-256 convient aussi bien que bcrypt."
    reponse: faux
    explication: "SHA-256 est rapide : on teste des milliards de mots de passe par seconde."
    phrase: "Utiliser SHA-256 ou MD5 pour les mots de passe : ils sont rapides, donc faciles à casser par force brute."
  - affirmation: "On peut augmenter le coût de bcrypt quand les machines deviennent plus puissantes."
    reponse: vrai
    explication: "Chaque +1 double le temps de calcul."
    phrase: "Le coût s'augmente avec le temps."
---

## Définition

**bcrypt** est une fonction de hachage **volontairement lente** et **salée**, conçue pour les mots de passe. Son **coût** est réglable : chaque +1 double le temps de calcul, pour garder le même temps d'attaque à mesure que les machines progressent. Argon2 et scrypt suivent la même idée.

## Analogie

Une serrure qui met une seconde à tourner : rien pour toi qui l'ouvres une fois, un enfer pour qui doit essayer un milliard de clés.

## En pratique

```json
{
  "empreinte": "$2b$12$R9h/cIPz0gi.URNNX3kh2OPST9/PgBkqquzi.Ss7KIUgO2t0jWMUW",
  "algorithme": "2b",
  "cout": 12,
  "sel_et_hash": "les 53 caractères suivants"
}
```

## Pièges courants

- Utiliser SHA-256 ou MD5 pour les mots de passe : ils sont rapides, donc faciles à casser par force brute.
- Garder le coût d'il y a dix ans : les machines vont plus vite, on l'augmente.

## À retenir

- Lent exprès, salé, réglable.
- Le coût s'augmente avec le temps.
- bcrypt, scrypt ou Argon2, jamais SHA-256 seul.
