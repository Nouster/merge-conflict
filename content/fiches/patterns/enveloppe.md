---
mot: ENVELOPPE
titre: Enveloppe (wrapper)
niveau: 2
voir_aussi: [WRAPPER, DECORATEUR, PROXY, ADAPTATEUR]
docs:
  - titre: Refactoring.Guru – Décorateur
    url: https://refactoring.guru/fr/design-patterns/decorator
defis:
  - affirmation: "Une enveloppe doit recopier tout le code de l'objet qu'elle entoure."
    reponse: faux
    explication: "Elle délègue : elle relaie l'appel à l'objet enveloppé."
    phrase: "Une enveloppe relaie les appels à l'objet qu'elle entoure."
  - affirmation: "Décorateur, Proxy et Adaptateur sont trois sortes d'enveloppes."
    reponse: vrai
    explication: "Ils diffèrent par leur intention."
    phrase: "Décorateur, Proxy et Adaptateur sont trois sortes d'enveloppes."
---

## Définition

Une **enveloppe** est un objet qui en **entoure** un autre : il reçoit les appels, fait éventuellement quelque chose avant ou après, puis les **relaie** à l'objet enveloppé. Décorateur (ajouter), Proxy (contrôler) et Adaptateur (traduire) en sont trois sortes.

## Analogie

Une housse de téléphone : le téléphone marche pareil, mais il gagne une protection ou un support.

## En Java

```java
interface Message { String texte(); }

class Simple implements Message {
    public String texte() { return "bonjour"; }
}

// L'enveloppe garde l'objet enveloppé et lui relaie l'appel
class EnMajuscules implements Message {
    private final Message enveloppe;
    EnMajuscules(Message m) { this.enveloppe = m; }
    public String texte() { return enveloppe.texte().toUpperCase(); }
}
```

## Pièges courants

- Recopier le code de l'objet au lieu de lui déléguer l'appel.
- Oublier de relayer une méthode : elle ne fait plus rien à travers l'enveloppe.

## À retenir

- Une enveloppe relaie les appels à l'objet qu'elle entoure.
- Décorateur, Proxy et Adaptateur sont trois sortes d'enveloppes.
