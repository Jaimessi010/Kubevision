# KubeVision

Aplicación web de demostración para validar el funcionamiento de **Docker Desktop Cloud Provider** con un servicio Kubernetes `LoadBalancer` en un clúster KIND. No administra el clúster ni consulta en vivo el API de Kubernetes: muestra los manifiestos originales y comandos de verificación. Usa `kubectl` o Headlamp para consultar estados reales.

## Componentes

- Aplicación estática HTML/CSS/JavaScript servida mediante Nginx.
- `Dockerfile` que incorpora la web y los manifiestos en la imagen.
- `kubernetes/namespace.yaml`, `deployment.yaml` y `service.yaml`.

## Prueba local sin Kubernetes

```bash
docker build -t kubevision:local .
docker run --rm --name kubevision-web -p 8080:8080 kubevision:local
```

Abre http://localhost:8080 y verifica que el explorador de manifiestos carga los archivos YAML.

## Despliegue a KIND

**Requisitos:** Docker Desktop iniciado; `kind` y `kubectl` instalados; clúster KIND creado con la configuración adecuada para Cloud Provider. La integración completa con el proveedor del repositorio principal se validará por separado.

```bash
# Reemplaza NOMBRE_CLUSTER por el nombre real del clúster KIND.
kind load docker-image kubevision:local --name NOMBRE_CLUSTER
kubectl apply -f kubernetes/namespace.yaml
kubectl apply -f kubernetes/deployment.yaml
kubectl apply -f kubernetes/service.yaml
kubectl rollout status deployment/kubevision -n kubevision
kubectl get pods,svc -n kubevision -o wide
```

El servicio podrá recibir `EXTERNAL-IP` cuando el Cloud Provider esté instalado y configurado correctamente. **Crear el Service no garantiza por sí mismo que se asigne una IP externa.**

Si se usa arquitectura ARM64 para el clúster, construye la imagen compatible con la arquitectura de los nodos. No publiques la imagen ni ejecutes `kind load` contra un clúster diferente por error.

## Evidencias recomendadas

1. Página KubeVision abierta localmente.
2. Vista de los manifiestos en KubeVision.
3. `kubectl get pods,svc -n kubevision -o wide` con estado real.
4. Validación de conectividad al `EXTERNAL-IP` cuando esté disponible.

## Relación con el repositorio principal

- **Principal:** `Jaimessi010/desktop-cloud-provider` — CI, CD, pruebas, IA, imagen del proveedor.
- **Demo:** `kubevision` — carga de trabajo para comprobar la funcionalidad de LoadBalancer.

Las pruebas, workflows y reportes de IA del proyecto principal se mantienen en su repositorio original; esta demo no los reemplaza.
