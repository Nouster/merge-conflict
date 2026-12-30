---
mot: DAL
titre: DAL (Data Access Layer)
niveau: 2
voir_aussi: []
docs:
- titre: Documentation DAL (Data Access Layer)
  url: https://en.wikipedia.org/wiki/Data_access_layer
defis:
- affirmation: Regrouper les requêtes dans une couche facilite le changement de stockage.
  reponse: vrai
  explication: La DAL isole le stockage.
  phrase: La DAL isole le stockage.
- affirmation: Le SQL écrit dans l'interface graphique fait partie de la DAL.
  reponse: faux
  explication: Le placer dans la couche d'accès aux données.
  phrase: 'Écrire du SQL dans l''interface graphique : le placer dans la couche d''accès aux données.'
---

## Définition

La DAL est **la couche qui regroupe tous les accès aux données**. Le reste de l'application ignore ainsi le SQL et le type de stockage.

## Analogie

Un magasinier va chercher les pièces pour que les ouvriers ne fouillent pas la réserve.

## En Java

```java
class Demo {
    interface UserStore { String find(int id); } // seule porte vers les données
    static class UserService {
        private final UserStore store;
        UserService(UserStore store) { this.store = store; }
        String greet(int id) { return "Bonjour " + store.find(id); }
    }
}
```

## Pièges courants

- Écrire du SQL dans l'interface graphique : le placer dans la couche d'accès aux données.
- Mettre les règles métier dans la DAL : la limiter à lire et écrire les données.

## À retenir

- La DAL isole le stockage.
- Le métier passe par elle pour les données.
