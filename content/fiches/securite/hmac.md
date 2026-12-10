---
mot: HMAC
titre: HMAC
niveau: 2
voir_aussi: [HACHAGE, GCM, JWT]
docs:
  - titre: RFC 2104 – HMAC
    url: https://www.rfc-editor.org/rfc/rfc2104
defis:
  - affirmation: "Un simple SHA-256 du message prouve qu'il vient de l'expéditeur."
    reponse: faux
    explication: "N'importe qui peut le recalculer."
    phrase: "Seul le détenteur de la clé peut produire un HMAC valide."
  - affirmation: "Comparer deux HMAC se fait en temps constant."
    reponse: vrai
    explication: "Pour ne pas laisser deviner octet par octet."
    phrase: "On compare deux HMAC en temps constant."
---

## Définition

Un **HMAC** est une empreinte calculée avec une **clé secrète** partagée : seul quelqu'un qui a la clé peut la produire. Il prouve que le message **n'a pas été modifié** et vient d'un détenteur de la clé. Les webhooks de GitHub ou Stripe en mettent un dans un en-tête.

## Analogie

Un cachet de cire fait avec un sceau que seuls deux amis possèdent.

## En Java

```java
import java.security.MessageDigest;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;

class Exemple {
    static boolean verifier(byte[] cle, byte[] corps, byte[] recu) throws Exception {
        Mac mac = Mac.getInstance("HmacSHA256");
        mac.init(new SecretKeySpec(cle, "HmacSHA256"));
        return MessageDigest.isEqual(mac.doFinal(corps), recu);   // comparaison en temps constant
    }
}
```

## Pièges courants

- Vérifier un webhook avec un hachage sans clé.
- Comparer les empreintes avec `equals` sur des chaînes.

## À retenir

- Seul le détenteur de la clé peut produire un HMAC valide.
- On compare deux HMAC en temps constant.
