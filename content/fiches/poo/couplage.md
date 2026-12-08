---
mot: COUPLAGE
titre: Couplage
niveau: 3
voir_aussi: [COHESION, INTERFACE, DEMETER]
docs:
  - titre: Wikipédia – Couplage (informatique)
    url: https://fr.wikipedia.org/wiki/Couplage_(informatique)
defis:
  - affirmation: "Les `new` de classes concrètes au cœur du code métier augmentent le couplage."
    reponse: vrai
    explication: "On dépend alors d'une implémentation précise."
    phrase: "Les `new` d'une classe concrète au cœur du code métier."
  - affirmation: "On cherche un couplage fort et une cohésion faible."
    reponse: faux
    explication: "C'est l'inverse : couplage faible, cohésion forte."
    phrase: "Objectif : **couplage faible, cohésion forte**."
---

## Définition

Le couplage mesure **à quel point une classe dépend des autres**. Un couplage fort signifie qu'elle connaît leurs détails (classes concrètes, attributs, ordre d'appel) : modifier l'une oblige à modifier l'autre. On cherche un **couplage faible**, en dépendant d'abstractions (interfaces) et de peu de choses.

## Analogie

Une lampe soudée au mur contre une lampe branchée sur une prise : la seconde se change en dix secondes, la première demande un électricien.

## En Java

```java
interface Notificateur {
    void envoyer(String message);
}

class Sms implements Notificateur {
    public void envoyer(String message) { /* API SMS */ }
}

// ✗ Couplage fort : Inscription crée et connaît la classe concrète
class InscriptionCouplee {
    private final Sms sms = new Sms();
    void inscrire(String nom) { sms.envoyer("Bienvenue " + nom); }
}

// ✓ Couplage faible : dépend d'une interface, reçue de l'extérieur
class Inscription {
    private final Notificateur notificateur;
    Inscription(Notificateur notificateur) { this.notificateur = notificateur; }
    void inscrire(String nom) { notificateur.envoyer("Bienvenue " + nom); }
}
```

## Pièges courants

- Les `new` d'une classe concrète au cœur du code métier.
- Accéder aux attributs internes d'un autre objet, ou enchaîner les appels (`a.getB().getC()`).
- Les singletons et les attributs `static` modifiables : tout le monde en dépend sans que ce soit visible.

## À retenir

- Objectif : **couplage faible, cohésion forte**.
- Dépendre d'interfaces, recevoir ses dépendances (injection).
- Test simple : peut-on tester la classe seule, en remplaçant ses dépendances ?
