
# Adelog WMS

Proyecto que incluye frontend y backend con deploy automatico en kubernetes.

## Deployment

En la carpeta /infra/k8s/ se encuentran los manifiestos de kubernetes:

### Balanceador de carga

Se ocupará Traefik v2.9 <https://doc.traefik.io/traefik/v2.9/>

- Ruta: /infra/k8s/production/ingress

Nombre archivo  | Descripción | |
------------- | -------------
0namespace-loadbalancer.yaml | Creacion namespace y load balancer digitalocean
1.2crd.yaml  | Instalacion persmisos para ingress controller treafik
1.9volume-certificates.yaml  | Creacion volumen para almacenar certificados ssl
1.10clusterRole.yaml  | Instalacion traefik
1.11binding.yaml  | Instalacion traefik
2deployments.yaml | Deployment traefik pod
4redirecthttpsmiddleware.yaml | instalacion plugin traefik

### Aplicación

- Ruta: /infra/k8s/production/deploments

Nombre archivo  | Descripción | |
------------- | -------------
namespace.yaml | Creacion namespace
frontend-deploy.yaml | deployment front
backend-deploy.yaml | deployment backend
ingress-deploy.yaml | agregar url al balanceador de carga

## PENDIENTE

- doc app bussiness logic

## Authors

- [@cocacodev](https://github.com/cocaco-dev)
