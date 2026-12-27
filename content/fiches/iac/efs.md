---
mot: EFS
titre: Amazon EFS
niveau: 3
voir_aussi: [ENI, MYSQL]
docs:
  - titre: "AWS – Amazon EFS"
    url: https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html
defis:
  - affirmation: "Un système EFS ne peut être monté que par une seule instance."
    reponse: faux
    explication: "Il est partagé en NFS par de nombreuses machines."
    phrase: "EFS est partagé."
  - affirmation: "EFS se monte avec le protocole NFS."
    reponse: vrai
    explication: "Les instances le voient comme un dossier."
    phrase: "EFS parle NFS."
---

## Définition

**EFS** (Elastic File System) est le **système de fichiers partagé** d'AWS : plusieurs machines le montent en même temps.

## Analogie

Une étagère commune dans un bureau, et non le tiroir personnel de chacun.

## En pratique

```hcl
resource "aws_efs_file_system" "partage" {
  encrypted = true
}
resource "aws_efs_mount_target" "a" {
  file_system_id = aws_efs_file_system.partage.id
  subnet_id      = var.subnet_id
}
```

## Pièges courants

- Oublier d'ouvrir le port 2049.
- Le confondre avec un volume EBS.

## À retenir

- EFS est partagé.
- EFS parle NFS.
