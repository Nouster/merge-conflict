---
mot: SORTANT
titre: Port sortant
niveau: 3
voir_aussi: [HEXAGONALE, ENTRANT, INVERSION, REPOSITORY]
docs:
  - titre: Alistair Cockburn – Hexagonal Architecture
    url: https://alistair.cockburn.us/hexagonal-architecture/
defis:
  - affirmation: "Le port sortant est défini par la couche base de données."
    reponse: faux
    explication: "Il est défini par le métier, qui en a besoin."
    phrase: "Le port sortant est défini par le métier, qui en a besoin."
  - affirmation: "On peut remplacer l'adaptateur de sortie par un faux en mémoire pour les tests."
    reponse: vrai
    explication: "Le métier ne voit que le port."
    phrase: "On remplace l'adaptateur de sortie par un faux pour les tests."
---

## Définition

Un port **sortant** est une **interface dont le métier a besoin** pour parler à l'extérieur : `DepotCommandes`, `EnvoiEmail`. Le métier la **définit**, un **adaptateur de sortie** l'implémente (SQL, SMTP). C'est l'inversion de dépendance appliquée.

## Analogie

Une prise USB sur un ordinateur : l'ordinateur fixe la forme, chaque appareil s'y branche.

## En Java

```java
// Défini dans le métier
interface EnvoiEmail { void envoyer(String a, String texte); }

class Inscription {
    private final EnvoiEmail email;
    Inscription(EnvoiEmail email) { this.email = email; }
    void inscrire(String adresse) { email.envoyer(adresse, "Bienvenue !"); }
}

// Adaptateur de sortie, côté technique
class EnvoiSmtp implements EnvoiEmail {
    public void envoyer(String a, String texte) { System.out.println("SMTP → " + a); }
}
```

## Pièges courants

- Laisser la couche technique définir l'interface : le métier en dépend alors.
- Faire fuir dans le port des types techniques (`ResultSet`, `HttpResponse`).

## À retenir

- Le port sortant est défini par le métier, qui en a besoin.
- On remplace l'adaptateur de sortie par un faux pour les tests.
