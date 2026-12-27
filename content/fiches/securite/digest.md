---
mot: DIGEST
titre: Digest (empreinte)
niveau: 2
voir_aussi: [HASH, SHA, HMAC]
docs:
  - titre: NIST – FIPS 180-4
    url: https://csrc.nist.gov/pubs/fips/180-4/upd1/final
defis:
  - affirmation: "On peut déchiffrer un digest pour retrouver le message."
    reponse: faux
    explication: "Le hachage est à sens unique et perd de l'information."
    phrase: "Un digest ne se déchiffre pas."
  - affirmation: "Un digest a la même taille quel que soit le message."
    reponse: vrai
    explication: "SHA-256 produit toujours 256 bits."
    phrase: "La taille d'un digest dépend de la fonction, pas du message."
---

## Définition

Un **digest** est le **résultat d'une fonction de hachage** : une empreinte de taille fixe qui change dès que le message change. Il sert à vérifier qu'une donnée n'a pas été altérée.

## Analogie

Le numéro de contrôle d'un colis : court, il trahit une erreur, mais on ne reconstruit pas le colis avec.

## En Java

```java
import java.security.MessageDigest;

class Empreinte {
    static byte[] de(byte[] donnees) throws Exception {
        // 32 octets, quelle que soit la taille des données
        return MessageDigest.getInstance("SHA-256").digest(donnees);
    }
}
```

## Pièges courants

- Croire qu'une empreinte seule prouve l'auteur : sans clé, n'importe qui la recalcule.
- Comparer avec une empreinte obtenue par le même canal non fiable.

## À retenir

- Un digest ne se déchiffre pas.
- La taille d'un digest dépend de la fonction, pas du message.
- Digest : empreinte de taille fixe, à sens unique.
- Intégrité oui, authenticité seulement avec une clé (HMAC) ou une signature.
