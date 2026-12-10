---
mot: DUPLICATION
titre: Duplication de code
niveau: 1
voir_aussi: [DRY, LISIBLE, DETTE]
docs:
  - titre: Wikipédia – Ne vous répétez pas
    url: https://fr.wikipedia.org/wiki/Ne_vous_r%C3%A9p%C3%A9tez_pas
defis:
  - affirmation: "Copier un bloc de code est sans risque s'il marche déjà."
    reponse: faux
    explication: "Un bug corrigé dans une copie reste dans les autres."
    phrase: "Un bug corrigé dans une copie reste dans les autres."
  - affirmation: "Deux codes qui se ressemblent par hasard peuvent rester séparés."
    reponse: vrai
    explication: "S'ils changent pour des raisons différentes."
    phrase: "Fusionner deux codes qui se ressemblent par hasard mais changent pour des raisons différentes."
---

## Définition

La **duplication**, c'est le **même code copié** à plusieurs endroits. Le jour où il faut le corriger, on oublie une copie et le bug reste. On regroupe le code commun dans **une méthode** que tout le monde appelle.

## Analogie

Une adresse notée dans trois carnets : tu déménages, tu en mets deux à jour, le troisième envoie le courrier au mauvais endroit.

## En Java

```java
class Prix {
    // Une seule méthode au lieu du même calcul copié dans trois classes
    static double avecRemise(double prix, int pourcent) {
        return prix * (100 - pourcent) / 100;
    }
}
```

## Pièges courants

- Copier-coller « pour aller vite » : chaque bug devra être corrigé plusieurs fois.
- Fusionner deux codes qui se ressemblent par hasard mais changent pour des raisons différentes.

## À retenir

- Un bug corrigé dans une copie reste dans les autres.
- On regroupe le code commun dans une seule méthode.
