---
mot: INVERSION
titre: Inversion de dépendance
niveau: 3
voir_aussi: [SOLID, INJECTION, IOC, HEXAGONALE]
docs:
  - titre: Wikipédia – Inversion des dépendances
    url: https://fr.wikipedia.org/wiki/Inversion_des_d%C3%A9pendances
defis:
  - affirmation: "L'inversion de dépendance, c'est la même chose que l'injection de dépendances."
    reponse: faux
    explication: "L'une dit qui définit l'interface ; l'autre, comment on fournit l'objet."
    phrase: "Confondre inversion de dépendance (qui définit l'interface) et injection (comment on fournit l'objet)."
  - affirmation: "Avec l'inversion de dépendance, c'est le métier qui définit l'interface."
    reponse: vrai
    explication: "Le code technique l'implémente."
    phrase: "C'est le métier qui définit l'interface ; la technique l'implémente."
---

## Définition

L'**inversion de dépendance** (le D de SOLID) : le code **métier** ne dépend pas du code technique ; il **définit une interface** dont il a besoin, et le code technique l'**implémente**. La flèche de dépendance est inversée : la base dépend du métier, pas l'inverse.

## Analogie

Une prise murale aux normes : c'est la maison qui fixe la forme de la prise, et chaque appareil s'y adapte.

## En Java

```java
// Couche métier : elle définit ce dont elle a besoin
interface DepotCommandes { void sauver(String commande); }

class ServiceCommande {
    private final DepotCommandes depot;
    ServiceCommande(DepotCommandes depot) { this.depot = depot; }
    void passer(String c) { depot.sauver(c); }
}

// Couche technique : elle dépend de l'interface du métier
class DepotPostgres implements DepotCommandes {
    public void sauver(String c) { System.out.println("INSERT " + c); }
}
```

## Pièges courants

- Confondre inversion de dépendance (qui définit l'interface) et injection (comment on fournit l'objet).
- Mettre l'interface du dépôt dans le paquet technique : le métier dépend encore de la technique.

## À retenir

- C'est le métier qui définit l'interface ; la technique l'implémente.
- Inversion et injection de dépendances sont deux idées différentes.
