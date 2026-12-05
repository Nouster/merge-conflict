---
mot: INJECTION
titre: Injection de dépendances
niveau: 3
voir_aussi: [COUPLAGE, INTERFACE, CONSTRUCTEUR, SINGLETON]
docs:
  - titre: Wikipédia – Injection de dépendances
    url: https://fr.wikipedia.org/wiki/Injection_de_d%C3%A9pendances
---

## Définition

L'injection de dépendances consiste à **fournir à un objet les objets dont il a besoin** (ses dépendances) au lieu de le laisser les créer lui-même. Le plus souvent, on les passe **par le constructeur**. On peut alors remplacer une dépendance (une vraie base de données par une fausse en test) sans toucher à la classe.

## Analogie

Un restaurant ne cultive pas ses légumes : il les reçoit de ses fournisseurs, et peut en changer sans modifier ses recettes.

## En Java

```java
interface DepotUtilisateurs {
    boolean existe(String email);
}

class ServiceInscription {
    private final DepotUtilisateurs depot;

    // La dépendance est injectée par le constructeur
    ServiceInscription(DepotUtilisateurs depot) {
        this.depot = depot;
    }

    boolean peutSInscrire(String email) {
        return !depot.existe(email);
    }
}

// En test : un faux dépôt, sans base de données
class DepotEnMemoire implements DepotUtilisateurs {
    public boolean existe(String email) { return email.equals("deja@inscrit.fr"); }
}

// new ServiceInscription(new DepotEnMemoire()).peutSInscrire("ana@exemple.fr") → true
```

## Pièges courants

- Injecter par des setters ou des attributs modifiables : l'objet peut exister à moitié configuré. Préférer le constructeur et des attributs `final`.
- Trop de dépendances dans un constructeur (plus de 4 ou 5) : la classe a sans doute trop de responsabilités.
- Croire qu'il faut un framework : l'injection, c'est d'abord passer des objets en paramètre.

## À retenir

- Ne pas faire `new` de ses dépendances : les recevoir.
- Injection par le constructeur + attributs `final`.
- Spring (`@Autowired`, injection par constructeur) et Jakarta EE (`@Inject`) l'automatisent.
