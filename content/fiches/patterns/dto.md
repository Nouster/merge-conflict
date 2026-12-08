---
mot: DTO
titre: DTO (Data Transfer Object)
niveau: 3
voir_aussi: [REPOSITORY, MVC, FACADE]
docs:
  - titre: Martin Fowler – Data Transfer Object
    url: https://martinfowler.com/eaaCatalog/dataTransferObject.html
---

## Définition

Un **DTO** (*Data Transfer Object*) est un objet **sans logique**, qui ne fait que **transporter des données** entre deux couches, par exemple de l'API vers le client. Il évite d'exposer directement les entités du domaine ou de la base.

## Analogie

Un bon de livraison : il recopie ce que le client doit savoir de la commande, pas les notes internes de l'entrepôt.

## En Java

```java
record Client(long id, String nom, String email, String motDePasseHache) {}

record ClientDto(String nom, String email) {           // seulement ce que l'API montre
    static ClientDto de(Client c) { return new ClientDto(c.nom(), c.email()); }
}

class Demo {
    public static void main(String[] args) {
        Client ada = new Client(1, "Ada", "ada@exemple.fr", "$2a$10$…");
        System.out.println(ClientDto.de(ada));          // pas de mot de passe
    }
}
```

## Pièges courants

- Renvoyer l'entité JPA telle quelle : champs internes exposés et sérialisation des relations paresseuses.
- Mettre des règles métier dans un DTO : il doit rester un simple transporteur.

## À retenir

- Transporte des données, sans logique.
- Filtre ce qui sort de l'application.
- Un `record` Java suffit souvent.
