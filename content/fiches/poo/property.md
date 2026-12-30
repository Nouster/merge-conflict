---
mot: PROPERTY
titre: Propriété
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Propriété
  url: https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/properties
defis:
- affirmation: Une propriété peut calculer sa valeur à chaque lecture.
  reponse: vrai
  explication: Elle s'écrit comme un champ et agit comme une méthode.
  phrase: Elle s'écrit comme un champ et agit comme une méthode.
- affirmation: Une propriété stocke forcément sa valeur dans un champ du même nom.
  reponse: faux
  explication: Elle peut la calculer à chaque lecture.
  phrase: 'Croire qu''elle stocke toujours une valeur : elle peut la calculer à chaque lecture.'
---

## Définition

Membre qui **s'utilise comme un champ mais passe par des accesseurs**. On peut ajouter un contrôle sans changer le code appelant.

## Analogie

Un distributeur : on croit prendre directement le billet, mais la machine vérifie d'abord.

## En pratique

```text
// C#
class Compte {
    private decimal solde;
    public decimal Solde => solde;   // lecture via un accesseur
}
```

## Pièges courants

- Croire qu'elle stocke toujours une valeur : elle peut la calculer à chaque lecture.
- Exposer un champ public modifiable : une propriété permet de contrôler l'écriture.

## À retenir

- Elle s'écrit comme un champ et agit comme une méthode.
- Une propriété sans écriture protège la valeur.
