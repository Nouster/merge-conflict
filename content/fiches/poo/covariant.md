---
mot: COVARIANT
titre: "Covariance"
niveau: 3
voir_aussi: [WILDCARD, OVERRIDE]
docs:
  - titre: "The Java Tutorials – Inheritance"
    url: https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html
defis:
  - affirmation: "Une méthode redéfinie peut renvoyer un sous-type."
    reponse: vrai
    explication: "C'est le retour covariant."
    phrase: "Le retour peut être plus précis."
  - affirmation: "`List<Integer>` est une `List<Number>`."
    reponse: faux
    explication: "Les génériques sont invariants."
    phrase: "Croire que `List<Chien>` est un sous-type de `List<Animal>`."
---

## Définition

La covariance autorise **un sous-type là où le type parent est attendu**, par exemple en type de retour redéfini.

## Analogie

Promettre un fruit et servir une pomme.

## En Java

```java
class A { A copie() { return new A(); } }
class B extends A { @Override B copie() { return new B(); } }
```

## Pièges courants

- Croire que `List<Chien>` est un sous-type de `List<Animal>`.
- Écrire dans un tableau covariant un type incompatible.

## À retenir

- Le retour peut être plus précis.
- Les génériques sont invariants.
