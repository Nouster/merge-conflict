---
mot: AFFINITY
titre: "Affinité de session"
niveau: 3
voir_aussi: [SHARD, MESH]
docs:
  - titre: "MDN – Glossaire : Cookie"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Cookie
defis:
  - affirmation: "L'affinité garantit une charge parfaitement équilibrée."
    reponse: faux
    explication: "Elle peut concentrer des clients sur une même instance."
    phrase: "Croire que l'affinité répartit équitablement la charge : elle peut concentrer des clients sur une instance."
  - affirmation: "Un cookie de répartition porte souvent ce lien."
    reponse: vrai
    explication: "Le répartiteur lit ce cookie pour renvoyer le client au même serveur."
    phrase: "Un cookie de répartition porte souvent ce lien."
---

## Définition

L'**affinité** (sticky session) fait en sorte qu'un client reste envoyé vers le même serveur derrière un répartiteur, souvent grâce à un cookie. Elle évite de perdre une session stockée en mémoire sur une instance.

## Analogie

Un client qui revient toujours au même guichet, car son dossier est dans le tiroir de ce guichet.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: text/html
Set-Cookie: SERVERID=s2; Path=/
```

## Pièges courants

- Croire que l'affinité répartit équitablement la charge : elle peut concentrer des clients sur une instance.
- Oublier qu'une instance qui tombe emporte les sessions qui lui étaient liées.

## À retenir

- L'affinité lie un client à une instance.
- Un cookie de répartition porte souvent ce lien.
