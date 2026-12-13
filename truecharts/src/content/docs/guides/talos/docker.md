---
title: Run Talos in Docker with ClusterTool
---

Build a Kubernetes lab with one Talos control plane and one worker on a single Docker host.
[ClusterTool v5.1.0](https://github.com/trueforge-org/clustertool/releases/tag/v5.1.0) can bootstrap both nodes without a virtual IP (VIP).
With a single control plane, there is no automatic failover.

:::caution[For testing only]
This setup is outside the TrueCharts support policy. Both nodes run as
[privileged containers](https://docs.docker.com/engine/containers/run/#runtime-privilege-and-linux-capabilities) with access to host devices.
Use a dedicated lab host.
:::

## Limitations

See the [Talos Docker guide](https://docs.siderolabs.com/talos/v1.14/platform-specific-installations/local-platforms/docker#caveats) for details.

- **Host kernel** — Both nodes share the host kernel. Compatibility depends on its version and enabled features.
- **System extensions** — Talos skips disk installation in container mode, so extensions specified in the installer image are unavailable.
- **Reset** — `talosctl reset` is unavailable. To start fresh, recreate both containers with new, empty storage directories.
- **Upgrades** — `talosctl upgrade` is unavailable. Update the image tags in Compose and recreate the containers with their existing storage.
- **Load balancing** — MetalLB has not been tested in this setup.
- **GPU support** — GPU passthrough and NVIDIA support have not been tested in this setup.
- **Logging** — Depending on the host kernel and container configuration, you may see BPF warnings in the container logs.
- **Storage** — Privileged containers can access host disks. Storage software such as Ceph may claim those disks and cause data loss.

## Plan the network

- **Docker host** — Use Docker Engine on x86-64 Linux with Compose and a LAN interface that supports multiple MAC addresses.
  The example uses `br0`. Reserve two unused addresses outside the DHCP pool.
- **Management machine** — Use a second machine or VM on the LAN with Bash, Git, `clustertool`, `talosctl` and `kubectl` on your `PATH`.
  With [macvlan](https://docs.docker.com/engine/network/drivers/macvlan/), the Docker host cannot reach its containers directly by default.
- **Cluster networks** — Choose separate pod and service ranges that do not overlap each other, your LAN, Docker networks or VPN routes.
  The examples use `172.18.0.0/16` for pods and `172.19.0.0/16` for services. Check your own Docker networks first.

On the Docker host, list the subnets already in use.

```bash
docker network ls -q | xargs docker network inspect --format '{{.Name}}{{range .IPAM.Config}}  {{.Subnet}}{{end}}'
```

## Start the Talos nodes

Save this as `compose.yaml` in a dedicated directory on the Docker host. Adjust `parent`, `subnet`, `gateway` and both `ipv4_address` values.
Use the same addresses throughout the guide. Replace `/mnt/tank/apps` with your host storage path.
For a fresh lab, use separate, empty directories for the control plane and worker.

The TrueNAS 27 test used kernel `6.18.65-production+truenas`, an Ubuntu management VM and Docker-managed volumes.
The example below uses bind mounts so you can choose where each node stores its data.
Talos `v1.15.0-rc.0` and Kubernetes `v1.38.0-rc.0` are the release candidates used in that test.

```yaml
services:
  control-1:
    container_name: control-1
    hostname: control-1
    image: ghcr.io/siderolabs/talos:v1.15.0-rc.0
    environment:
      PLATFORM: container
    privileged: true
    security_opt:
      - seccomp=unconfined
    read_only: true
    restart: "no"
    stop_grace_period: 1m
    cpus: 2.0
    mem_limit: 6g
    tmpfs:
      - /run
      - /system
      - /tmp
    volumes:
      - /mnt/tank/apps/talos/control/system/state:/system/state
      - /mnt/tank/apps/talos/control/system/var:/var
      - /mnt/tank/apps/talos/control/system/opt:/opt
      # Legacy mounts for Talos versions prior to v1.14.
      # - /mnt/tank/apps/talos/control/system/cni:/etc/cni
      # - /mnt/tank/apps/talos/control/system/kubernetes:/etc/kubernetes
      # - /mnt/tank/apps/talos/control/system/libexec:/usr/libexec/kubernetes
      # Optional for ZFS integrations that require the host ZFS device.
      # - /dev/zfs:/dev/zfs
      # Optional separate storage for OpenEBS LocalPV Hostpath.
      # - /mnt/tank/apps/talos/control/data/openebs:/var/mnt/openebs
    networks:
      talosnet:
        ipv4_address: 192.168.10.50

  worker-1:
    container_name: worker-1
    hostname: worker-1
    image: ghcr.io/siderolabs/talos:v1.15.0-rc.0
    environment:
      PLATFORM: container
    privileged: true
    security_opt:
      - seccomp=unconfined
    read_only: true
    restart: "no"
    stop_grace_period: 1m
    cpus: 2.0
    mem_limit: 6g
    tmpfs:
      - /run
      - /system
      - /tmp
    volumes:
      - /mnt/tank/apps/talos/worker/system/state:/system/state
      - /mnt/tank/apps/talos/worker/system/var:/var
      - /mnt/tank/apps/talos/worker/system/opt:/opt
      # Legacy mounts for Talos versions prior to v1.14.
      # - /mnt/tank/apps/talos/worker/system/cni:/etc/cni
      # - /mnt/tank/apps/talos/worker/system/kubernetes:/etc/kubernetes
      # - /mnt/tank/apps/talos/worker/system/libexec:/usr/libexec/kubernetes
      # Optional for ZFS integrations that require the host ZFS device.
      # - /dev/zfs:/dev/zfs
      # Optional separate storage for OpenEBS LocalPV Hostpath.
      # - /mnt/tank/apps/talos/worker/data/openebs:/var/mnt/openebs
    networks:
      talosnet:
        ipv4_address: 192.168.10.51

networks:
  talosnet:
    driver: macvlan
    driver_opts:
      parent: br0
    ipam:
      driver: default
      config:
        - subnet: 192.168.10.0/24
          gateway: 192.168.10.1
```

On **TrueNAS**, you can deploy the same YAML as a [custom app](https://www.truenas.com/docs/scale/27/apps/installcustomappscreens/).
Under **Apps → Discover**, open the menu and choose **Install via YAML**. Skip `docker compose up` if you use the app.

For a command-line deployment, run these commands from the directory containing `compose.yaml`.

```bash
docker compose config --quiet
docker compose up -d
docker compose ps
```

## Check maintenance mode

Run all remaining commands on the **management machine**. Before sending any configuration, check both nodes.

```bash
for ip in 192.168.10.50 192.168.10.51; do
  talosctl -n "$ip" get machinestatus --insecure
  talosctl -n "$ip" get platformmetadata --insecure -o yaml
done
```

Check that both nodes are in `maintenance` with `READY` set to `true`. Verify `spec.platform` is `container` and each hostname matches Compose.
Use `--insecure` only during maintenance. If port `50000` refuses connections, check `docker compose logs --tail 100` on the Docker host.
A failure to mount the `/etc` overlay can indicate an incompatible host kernel.

## Configure ClusterTool

Start in a new directory. Keep `age.agekey`, generated credentials and decrypted secrets private.

```bash
mkdir talos-lab
cd talos-lab
git init
clustertool init
```

### Set the addresses

In `kubernetes/config/cluster-secrets.sops.yaml`, keep the Secret header and replace the entire `stringData` section with the following.
Omit `VIP` and unused domain and Git settings. Empty values fail validation.

```yaml
stringData:
  GATEWAY: 192.168.10.1
  CONTROL1IP: 192.168.10.50
  WORKER1IP: 192.168.10.51
  PODNET: 172.18.0.0/16
  SVCNET: 172.19.0.0/16
```

### Define the nodes

Replace `talos/clustertool.yaml` with this minimal configuration. Keep `talosVersion` in sync with both Docker image tags.

```yaml
apiVersion: clustertool/v1
kind: ClusterConfig
clusterName: talos-lab
talosVersion: v1.15.0-rc.0
kubernetesVersion: v1.38.0-rc.0

nodes:
  - name: control-1
    role: control-plane
    address: ${CONTROL1IP}
  - name: worker-1
    role: worker
    address: ${WORKER1IP}

bootstrap:
  crd: []
  steps: []
```

ClusterTool still installs Cilium and the kubelet CSR approver. The empty lists skip optional CRDs and applications,
including Flux, MetalLB and Longhorn.

### Match the node patches to Compose

Copy the existing `control-1` patch directory for the worker.

```bash
cp -R talos/patches/nodes/control-1 talos/patches/nodes/worker-1
```

Set the hostname in both directories and update the worker address as shown below.
Keep `${GATEWAY}` in both network patches and adjust `/24` to match your LAN prefix.

| Directory under `talos/patches/nodes/` | `10-hostname.yaml` → `hostname` | `20-network.yaml` → `address` |
| --- | --- | --- |
| `control-1` | `control-1` | `${CONTROL1IP}/24` |
| `worker-1` | `worker-1` | `${WORKER1IP}/24` |

The default link selector works with one network interface per container. Keep the host DNS settings in `talos/patches/all/20-network.yaml`.
You can remove `00-install.yaml` from both node directories or leave it unchanged.
Talos skips disk installation in container mode.

### Remove the VIP references

Make these changes under `talos/patches/` before running ClusterTool again.

| File | Change |
| --- | --- |
| `control-plane/40-vip.yaml` | Delete this file. The default file contains only `Layer2VIPConfig`. |
| `all/10-cluster.yaml` | Remove only `- ${VIP}` from `machine.certSANs`. |
| `control-plane/10-kubernetes.yaml` | Remove only `- ${VIP}` from `certExtraSANs`. |

Keep `127.0.0.1` and the rest of both certificate patches. You do not need to substitute the control-plane IP for `${VIP}`.

## Bootstrap the cluster

Finish initialization and generate the node configurations. ClusterTool v5.1.0 bundles `talosctl` v1.14.8.
With Talos v1.15, you will see a compatibility warning. Check that the selected versions match your lab before continuing.

```bash
clustertool init
clustertool genconfig
```

Check the warning about the missing VIP. It should show `control-1` at `https://192.168.10.50:6443`.

```bash
clustertool talos apply
```

Confirm the new cluster bootstrap only after checking the target nodes. ClusterTool detects the container platform
and skips the installation disk and schematic checks. Wait for `Bootstrap: Completed Successfully!`.

## Verify the cluster

```bash
kubectl get nodes -o wide
kubectl get pods -A
```

Both nodes should be `Ready`, with Cilium running on each node.

## Storage and restarts

Keep the same host directories for `/system/state`, `/var` and `/opt` when recreating each container.
Deleting these directories destroys node data, including etcd on the control plane.

Leave both optional mounts commented out for this lab. ClusterTool v5.1.0 uses `/var/mnt/openebs` for OpenEBS LocalPV Hostpath.
The existing `/var` mount covers this path. Enable the separate mount only if you want to store that data elsewhere.

This bootstrap does not install a Kubernetes storage provisioner. Check `kubectl get storageclass` before deploying an app that requests a volume.
Without a matching persistent volume or provisioner, its claim can stay `Pending`. For disposable data, use `emptyDir` if the chart supports it.
