---
mot: OUTBOX
titre: Outbox (boîte d'envoi)
niveau: 3
voir_aussi: [BUS, PUBLIER, ASYNCHRONE]
docs:
  - titre: Microservices.io – Transactional outbox
    url: https://microservices.io/patterns/data/transactional-outbox.html
defis:
  - affirmation: "On peut sauver en base puis publier sur le bus sans risque de perte."
    reponse: faux
    explication: "Si le programme tombe entre les deux, le message est perdu."
    phrase: "Le message est écrit dans la même transaction que les données."
  - affirmation: "Avec une outbox, un message peut être envoyé deux fois."
    reponse: vrai
    explication: "Les lecteurs doivent savoir l'ignorer."
    phrase: "Oublier qu'un message peut partir deux fois : les lecteurs doivent l'ignorer s'ils l'ont déjà traité."
---

## Définition

L'**outbox** résout un problème précis : sauver une donnée **et** publier un message, sans perdre l'un si l'autre échoue. On écrit le message dans une **table de la même base**, dans **la même transaction** ; un processus à part l'envoie ensuite sur le bus.

## Analogie

Poser une lettre dans le panier « courrier à envoyer » du bureau : elle partira, même si tu rentres chez toi.

## En Java

```java
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

class Commandes {
    void passer(Connection cx, long id) throws SQLException {
        cx.setAutoCommit(false);
        try (PreparedStatement c = cx.prepareStatement("INSERT INTO commande(id) VALUES (?)");
             PreparedStatement o = cx.prepareStatement("INSERT INTO outbox(type, cle) VALUES ('CommandePassee', ?)")) {
            c.setLong(1, id); c.executeUpdate();
            o.setLong(1, id); o.executeUpdate();     // le message, dans la même transaction
            cx.commit();
        } catch (SQLException e) { cx.rollback(); throw e; }
    }
}
```

## Pièges courants

- Sauver en base puis publier sur le bus : un plantage entre les deux perd le message.
- Oublier qu'un message peut partir deux fois : les lecteurs doivent l'ignorer s'ils l'ont déjà traité.

## À retenir

- Le message est écrit dans la même transaction que les données.
- Un processus à part envoie ensuite les messages de l'outbox.
