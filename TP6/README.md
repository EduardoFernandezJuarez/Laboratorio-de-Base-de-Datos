# TP6 – TiDB sobre Podman (Grupo 3)

Laboratorio de Bases de Datos – 2026 – Universidad Nacional del Comahue

Cluster distribuido de TiDB (NewSQL) levantado con contenedores de Podman dentro de un único pod, sobre el caso de uso: *visitas hechas por profesionales a los pacientes*

---

## 1. Versiones utilizadas

| Componente | Version | Imagen |
|---|---|---|
| TiDB (capa SQL) | v8.5.5 (Community Edition) | docker.io/pingcap/tidb:v8.5.5 |
| TiKV (almacenamiento) | v8.5.5 | docker.io/pingcap/tikv:v8.5.5 |
| PD (Placement Driver) | v8.5.5 | docker.io/pingcap/pd:v8.5.5 |
| Cliente SQL | MySQL 8.0 | docker.io/library/mysql:8.0 |
| Podman | 5.4.2 | — |

Entorno donde se probo: escritorio remoto de la facultad, Linux, 7,8 GiB de RAM y 30 GB de disco, usuario sin privilegios de root.

---

## 2. Arquitectura

Un pod (grupo3-tidb) con 7 contenedores:

| Contenedor | Rol | Puertos (dentro del pod) |
|---|---|---|
| pd1, pd2, pd3 | Cluster de PD: metadatos, ubicación de las Regions, timestamps (TSO). Eligen líder por Raft | 2379/2380, 2479/2480, 2579/2580 |
| tikv1, tikv2, tikv3 | Cluster de TiKV: almacén clave-valor distribuido, 3 réplicas por Region (Raft) | 20160/20180, 20161/20181, 20162/20182 |
| tidb | Servidor SQL compatible con MySQL. Sin estado (stateless | 4000 (SQL), 10080 (estado) |

Como los contenedores de un pod comparten la red, cada nodo usa puertos distintos y todos se comunican por 127.0.0.1.

---

## 3. Requisitos previos

- Podman instalado.
- Al menos 4 GB de disco libre y unos 3 GB de RAM disponible. Verificar con:  
  df -h ~  
  free -h  
- Los puertos 4000, 10080 y 2379 libres en el equipo.
- Descargar archivo tikv.toml de la carpeta /tidb del repositorio

---

## 4. Orden de ejecución

Los contenedores se levantan en este orden: primero los 3 PD, después los 3 TiKV (que se registran en PD) y al final TiDB (que le pregunta a PD dónde están los TiKV). El orden es obligatorio: si TiDB arranca antes que los TiKV, se cae con error.

### Paso 1: Copiar la configuración de TiKV

El archivo tikv.toml tiene que estar en ~/tidb/tikv.toml, porque los contenedores de TiKV lo leen desde ahí cada vez que arrancan:

```bash
mkdir -p ~/tidb
cp tidb/tikv.toml ~/tidb/
```
Por defecto, cada TiKV supone que tiene la máquina entera para él, entonces reserva 5 GiB de disco y calcula su memoria sobre toda la RAM. Con 3 TiKV en un equipo de 7,8 GiB de RAM y unos 4 GB de disco libre, TiKV consideraba el disco lleno y rechazaba las escrituras, y TiDB se caía durante el bootstrap. El archivo baja esos valores

### Paso 2: Bajar las imágenes

```bash
podman pull docker.io/pingcap/pd:v8.5.5
podman pull docker.io/pingcap/tikv:v8.5.5
podman pull docker.io/pingcap/tidb:v8.5.5
```

### Paso 3: Crear el pod

```bash
podman pod create --name grupo3-tidb -p 4000:4000 -p 10080:10080 -p 2379:2379
```

### Paso 4: Levantar los 3 nodos PD

```bash
podman run -d --pod grupo3-tidb --name pd1 \
  -v /etc/localtime:/etc/localtime:ro -v pd1-data:/data \
  docker.io/pingcap/pd:v8.5.5 \
  --name="pd1" --data-dir="/data/pd1" \
  --client-urls="http://0.0.0.0:2379" --advertise-client-urls="http://127.0.0.1:2379" \
  --peer-urls="http://0.0.0.0:2380"   --advertise-peer-urls="http://127.0.0.1:2380" \
  --initial-cluster="pd1=http://127.0.0.1:2380,pd2=http://127.0.0.1:2480,pd3=http://127.0.0.1:2580"

podman run -d --pod grupo3-tidb --name pd2 \
  -v /etc/localtime:/etc/localtime:ro -v pd2-data:/data \
  docker.io/pingcap/pd:v8.5.5 \
  --name="pd2" --data-dir="/data/pd2" \
  --client-urls="http://0.0.0.0:2479" --advertise-client-urls="http://127.0.0.1:2479" \
  --peer-urls="http://0.0.0.0:2480"   --advertise-peer-urls="http://127.0.0.1:2480" \
  --initial-cluster="pd1=http://127.0.0.1:2380,pd2=http://127.0.0.1:2480,pd3=http://127.0.0.1:2580"

podman run -d --pod grupo3-tidb --name pd3 \
  -v /etc/localtime:/etc/localtime:ro -v pd3-data:/data \
  docker.io/pingcap/pd:v8.5.5 \
  --name="pd3" --data-dir="/data/pd3" \
  --client-urls="http://0.0.0.0:2579" --advertise-client-urls="http://127.0.0.1:2579" \
  --peer-urls="http://0.0.0.0:2580"   --advertise-peer-urls="http://127.0.0.1:2580" \
  --initial-cluster="pd1=http://127.0.0.1:2380,pd2=http://127.0.0.1:2480,pd3=http://127.0.0.1:2580"
```

Esperar unos 15 segundos a que los PD formen el cluster y elijan lider.

### Paso 5: Levantar los 3 TiKV

```bash
podman run -d --pod grupo3-tidb --name tikv1 \
  -v /etc/localtime:/etc/localtime:ro -v tikv1-data:/data \
  -v $HOME/tidb/tikv.toml:/tikv.toml:ro \
  docker.io/pingcap/tikv:v8.5.5 \
  --config=/tikv.toml \
  --addr="0.0.0.0:20160" --advertise-addr="127.0.0.1:20160" \
  --status-addr="0.0.0.0:20180" --advertise-status-addr="127.0.0.1:20180" \
  --data-dir="/data/tikv1" \
  --pd="127.0.0.1:2379,127.0.0.1:2479,127.0.0.1:2579"

podman run -d --pod grupo3-tidb --name tikv2 \
  -v /etc/localtime:/etc/localtime:ro -v tikv2-data:/data \
  -v $HOME/tidb/tikv.toml:/tikv.toml:ro \
  docker.io/pingcap/tikv:v8.5.5 \
  --config=/tikv.toml \
  --addr="0.0.0.0:20161" --advertise-addr="127.0.0.1:20161" \
  --status-addr="0.0.0.0:20181" --advertise-status-addr="127.0.0.1:20181" \
  --data-dir="/data/tikv2" \
  --pd="127.0.0.1:2379,127.0.0.1:2479,127.0.0.1:2579"

podman run -d --pod grupo3-tidb --name tikv3 \
  -v /etc/localtime:/etc/localtime:ro -v tikv3-data:/data \
  -v $HOME/tidb/tikv.toml:/tikv.toml:ro \
  docker.io/pingcap/tikv:v8.5.5 \
  --config=/tikv.toml \
  --addr="0.0.0.0:20162" --advertise-addr="127.0.0.1:20162" \
  --status-addr="0.0.0.0:20182" --advertise-status-addr="127.0.0.1:20182" \
  --data-dir="/data/tikv3" \
  --pd="127.0.0.1:2379,127.0.0.1:2479,127.0.0.1:2579"
```

Esperar unos 30 segundos a que los TiKV se registren en PD.

### Paso 6: Levantar TiDB

```bash
podman run -d --pod grupo3-tidb --name tidb \
  -v /etc/localtime:/etc/localtime:ro \
  docker.io/pingcap/tidb:v8.5.5 \
  --store=tikv \
  --path="127.0.0.1:2379,127.0.0.1:2479,127.0.0.1:2579" \
  --advertise-address="127.0.0.1"
```

### Paso 7: Esperar a que TiDB termine de arrancar

La primera vez, TiDB crea sus tablas de sistema, lo que tarda uno o dos minutos.

### Paso 8: Conectarse

```bash
podman run --rm -it --pod grupo3-tidb docker.io/library/mysql:8.0 \
  mysql -h 127.0.0.1 -P 4000 -u root
```

Verificación:

```sql
SELECT tidb_version();
SELECT store_id, address, store_state_name FROM information_schema.tikv_store_status;
```

Tiene que mostrar Release Version: v8.5.5, Store: tikv y los 3 TiKV en estado Up.

