---
mot: LONG
titre: "long (type primitif)"
niveau: 2
voir_aussi: ["MAX", "NULL"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "Un littéral long se termine par la lettre L."
    reponse: vrai
    explication: "Par exemple 42L est un long."
    phrase: "64 bits, donc de très grands entiers."
  - affirmation: "Un long est un type sur 16 bits."
    reponse: faux
    explication: "Il est sur 64 bits, plus large que int."
    phrase: "Ranger un `long` dans un `int` : il faut une conversion, et le nombre peut être faussé."
---

## Définition

Type Java **entier sur 64 bits**, plus grand que `int`. Un littéral s'écrit avec le suffixe **L**.

## Analogie

Comme un tiroir plus grand qu'une boîte : il contient des nombres plus gros.

## En Java

```java
long id = 42L; // suffixe L pour un littéral long
```

## Pièges courants

- Ranger un `long` dans un `int` : il faut une conversion, et le nombre peut être faussé.
- Le suffixe L est obligatoire au-delà de la capacité d'un int.

## À retenir

- 64 bits, donc de très grands entiers.
- Le suffixe L indique un littéral long.
