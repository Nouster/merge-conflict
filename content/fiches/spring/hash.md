---
mot: HASH
titre: "Hash (empreinte)"
niveau: 2
voir_aussi: ["ARGON", "BCRYPT"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "Un hash ne permet pas de retrouver la donnée d'origine."
    reponse: vrai
    explication: "La fonction est conçue pour être à sens unique."
    phrase: "Taille fixe, sens unique."
  - affirmation: "Un hash peut être déchiffré avec la bonne clé."
    reponse: faux
    explication: "Un hash n'est pas un chiffrement réversible."
    phrase: "Un hash simple n'est pas suffisant pour stocker un mot de passe."
---

## Définition

Résultat **de taille fixe** calculé à partir d'une donnée. La fonction est à **sens unique** : on ne remonte pas à la donnée d'origine.

## Analogie

Comme l'empreinte digitale d'une personne : unique en pratique, impossible à refaire en sens inverse.

## En Java

```java
String empreinte = DigestUtils.sha256Hex(texte); // empreinte à sens unique
```

## Pièges courants

- Un hash simple n'est pas suffisant pour stocker un mot de passe.
- Un hash n'est pas un chiffrement : on ne le déchiffre pas.

## À retenir

- Taille fixe, sens unique.
- Pour les mots de passe, préférer un algorithme lent.
